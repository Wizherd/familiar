// A face for Claude. It only watches: every hook passes its event on untouched, nothing leaves this Mac, and nothing is added to
// what the model reads, so it costs no tokens. Two things are remembered: the avatar, and whether it is switched off.
import type { EngineInterface, Register } from 'claude-code'
import { LOOKS, copy, draw, newFace, restore, show, step, wear, type Activity, type Face, type FeelingName, type Look } from './face'

const PANE = 'face', SAVED = 'avatar', OFF = 'off'
const LOOKING = /^(Read|Grep|Glob|LS|WebSearch|WebFetch|ToolSearch|mcp__.*(read|get|list|search|screenshot|find).*)$/i
const GLAD = /\b(love|perfect|amazing|awesome|beautiful|great|nice|cool|good job|thank(s| you)|wow)\b/i
const SAD = /\b(hate|wrong|weird|ugly|terrible|horrible|bad|broken|not what|don'?t like|dont like|doesn'?t work)\b/i
/** The clock's beat in milliseconds, and how many beats a picture stays up: lively, resting, left alone, asleep. */
const BEAT = 125, LIVELY = 1, RESTING = 1, ALONE = 2, ASLEEP = 4
/** A mood that has settled is recorded once and then played back and forth: no more working out. */
/** Between two jobs it stays gathered this many seconds, so it does not hop in and out. */
const LINGER = 1.5
const SETTLE = 16, REEL = 240, SHORT = 96
/** Left alone this many seconds it looks down, dozes off, and at last stops moving altogether. */
const DOCILE = 90, DOZE = 240, STILL = 600

type Clock = { key: string; tick: () => string | undefined; word: () => string; size: () => { columns: number; rows: number }; answered: (deny: unknown) => void; stop: (() => void) | undefined }
function start($: EngineInterface, clock: Clock) {
  clock.stop?.()
  let since = 0, said = ''
  const timer = $.clock.every(BEAT, () => {
    const cells = clock.tick(), word = clock.word()
    if (word !== said) { said = word; since = 0; $.ui.invalidate('ui.render'); return }      // the word under the picture is the panel's own text: a new word is a new drawing
    if (!cells) return
    if (++since >= 8) { since = 0; $.ui.invalidate('ui.render'); return }      // once a second the panel's own drawing is renewed: a repaint from it never shows an old position
    void $.ui.blit({ requestId: PANE, key: clock.key, cells, ...clock.size() }).then(answer => clock.answered(answer.deny)).catch(() => clock.answered(true))
  })
  clock.stop = () => { timer.cancel(); clock.stop = undefined }
}
/** Off means off: the clock stops, the panel closes, and new sessions start without it. */
async function turnOff($: EngineInterface, halt: () => void) {
  halt()
  await $.store.set(OFF, true).catch(() => undefined)
  await $.ui.close({ id: PANE }).catch(() => undefined)
}

export const register: Register = on => {
  const face = newFace()
  let size = { columns: 0, rows: 0 }, mood: FeelingName = 'calm', flash: FeelingName | undefined, flashLeft = 0, doing: Activity = 'idle', running = 0, held = 0, quiet = 0, missed = 0, tools = 0, troubles = 0, turning = false
  let beat = 0, shown = ''
  let scene = '', settled = 0, reel: { cells: string; at: Face }[] = [], place = 0, way = 1, looping = false, refused = 0

  const say = (feeling: FeelingName, seconds: number) => { flash = feeling; flashLeft = seconds; quiet = 0 }
  const words = () => (flash ?? mood) === 'asleep' ? 'dozing' : face.activity === 'working' ? 'working' : face.activity === 'thinking' ? 'thinking' : face.activity === 'listening' ? 'listening' : (flash ?? mood)
  const picture = () => { const cells = draw(face, size.columns, size.rows); return new Uint8Array(cells.buffer).toBase64() }
  const find = (name: unknown): Look | undefined => LOOKS.find(one => one.name.toLowerCase() === String(name ?? '').trim().toLowerCase())

  /** The next picture: played from the reel where there is one, worked out where there is not. */
  const advance = (dt: number, activity: Activity) => {
    const feeling = flash ?? mood, now = `${feeling} ${activity} ${face.look.name} ${size.columns} ${size.rows}`
    const long = feeling === 'asleep' || feeling === 'docile' ? SHORT : REEL
    if (now !== scene) {
      // pick up exactly where the reel was, so nothing jumps
      if (looping) restore(face, reel[place]!.at)
      scene = now; looping = false; settled = 0; reel = []; place = 0; way = 1
    }
    if (looping) { place += way; if (place <= 0 || place >= reel.length - 1) way = -way; return reel[place]!.cells }
    show(face, feeling, activity); step(face, dt)
    const cells = picture()
    if (++settled > SETTLE) { reel.push({ cells, at: copy(face) }); place = reel.length - 1; way = -1; looping = reel.length >= long }
    return cells
  }

  /** One beat of the clock: the next picture to show, or nothing when there is nothing new. */
  const tick = (): string | undefined => {
    const dt = BEAT / 1000
    if (flashLeft > 0 && (flashLeft -= dt) <= 0) flash = undefined
    // a quick look-up never turns it into the ball; real work does
    held = running > 0 ? Math.min(Math.max(held, 0) + dt, 0.6 + LINGER) : Math.max(0, Math.min(held, 0.6 + LINGER) - dt)
    const activity: Activity = held > 0.6 ? 'working' : doing
    if (!turning && !flash) { quiet += dt; mood = quiet > DOZE ? 'asleep' : quiet > DOCILE ? 'docile' : 'calm' } else quiet = 0
    if (!size.columns || quiet > STILL || (missed > 0 && missed-- > 1)) return undefined
    const every = turning || flash ? LIVELY : mood === 'asleep' ? ASLEEP : mood === 'docile' ? ALONE : RESTING
    if (++beat % every) return undefined
    const cells = advance(dt * every, activity); if (cells === shown) return undefined
    return shown = cells
  }
  // a name of its own for each load: a copy left over from before a reload can no longer draw into this one's panel
  const clock: Clock = { key: `face-${Math.random().toString(36).slice(2, 8)}`, tick, word: words, size: () => size, answered: deny => { if (!deny) { refused = 0; return } if (++refused > 3) { clock.stop?.(); return } if (!missed) missed = 8 }, stop: undefined }
  const halt = () => { clock.stop?.(); reel = []; looping = false; scene = ''; shown = ''; size = { columns: 0, rows: 0 } }

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'face', description: `Show the face, change it (${LOOKS.map(one => one.name.toLowerCase()).join(', ')}), or /face off` })
    const kept = await $.store.get(SAVED).catch(() => undefined), worn = find(kept === 'Cat' ? 'Dome' : kept); if (worn) wear(face, worn)
    if ((await $.store.get(OFF).catch(() => undefined)) !== true) { void $.ui.open({ id: PANE, title: 'Claude' }); start($, clock) }
    return next(e)
  })
  on('session.end', ($, e, next) => { halt(); return next(e) })
  // closing the panel stops the work too; only /face off is remembered for the next session
  on('ui.close', { id: PANE }, ($, e, next) => { halt(); return next(e) })

  on('command.run', { command: 'face' }, async ($, e) => {
    const asked = e.args.trim().toLowerCase(), next = find(asked)
    if (asked === 'off') { await turnOff($, halt); return { text: 'Off, and it will stay off in new sessions. Type /face to bring me back.' } }
    if (asked && asked !== 'on' && !next) return { text: `I don't have that one. Try: ${LOOKS.map(one => one.name.toLowerCase()).join(', ')}, or off.` }
    if (next) { wear(face, next); await $.store.set(SAVED, next.name).catch(() => undefined) }
    quiet = 0; await $.store.set(OFF, false).catch(() => undefined)
    const { isPlaced } = await $.ui.open({ id: PANE, title: 'Claude' })
    $.ui.invalidate('ui.render'); if (!clock.stop) start($, clock)
    return { text: !isPlaced ? 'The window is too narrow for a panel. Make it wider and type /face again.' : next ? `${next.name} it is.` : 'Here I am.' }
  })

  on('prompt.submit', ($, e, next) => {
    doing = 'listening'
    if (!e.isMeta) { if (SAD.test(e.text)) say('deflated', 3.5); else if (GLAD.test(e.text)) say('delighted', 4) }
    return next(e)
  })
  on('turn.start', ($, e, next) => {
    if (!e.agentId) { turning = true; doing = 'thinking'; tools = 0; troubles = 0; mood = 'curious' }
    return next(e)
  })
  on('tool.call', async ($, e, next) => {
    const looking = LOOKING.test(e.tool)
    tools++; mood = looking ? 'curious' : 'warm'
    if (!looking) running++
    try {
      const answer = await next(e)
      if (answer.deny !== undefined) say('startled', 1.8)
      else if (answer.isError) { troubles++; say(troubles > 2 ? 'angry' : 'unsure', 2.6) }
      else if (troubles && !looking) { troubles = 0; say('warm', 2) }
      return answer
    } finally { if (!looking) running = Math.max(0, running - 1) }
  })
  on('turn.complete', ($, e, next) => {
    if (!e.agentId) { turning = false; running = 0; doing = 'idle'; mood = 'calm'; if (e.reason === 'aborted') say('startled', 2); else if (e.reason === 'answer') say(tools > 5 ? 'delighted' : 'warm', tools > 5 ? 6 : 4); else say('deflated', 5) }
    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, ($, e) => {
    if (e.surface !== 'terminal') { const { Box, Text } = $.ui.resolve(e); return <Box><Text dimColor>{words()}</Text></Box> }
    const { Box, Button, Raster, Text } = $.ui.resolve(e)
    // the menu sits in short rows in the middle, never edge to edge
    const across = Math.max(16, e.props.bodyColumns), most = Math.min(across - 2, 26), lines: (Look | undefined)[][] = [[]]
    for (const one of [...LOOKS, undefined]) { const last = lines[lines.length - 1]!, name = one?.name ?? 'Off', long = last.reduce((n, o) => n + (o?.name ?? 'Off').length + 2, 0); if (last.length && long + name.length > most) lines.push([one]); else last.push(one) }
    const bar = lines.length + 1
    let columns = Math.min(across, 200), rows = Math.max(8, Math.min((e.props.scroll?.bodyRows ?? (e.viewport?.rows ?? 30) - 6) - bar - 2, 120))
    // one row or column less than before is not a new size (a scroll bar or a status line coming and going)
    if (size.columns === columns && rows > size.rows && rows - size.rows <= 1) rows = size.rows
    // a redraw shows the very picture that is up, so nothing jumps
    const same = shown && size.columns === columns && size.rows === rows
    size = { columns, rows }; missed = 0; refused = 0; if (!same) shown = picture()
    const pick = (one: Look) => async () => { wear(face, one); $.ui.invalidate('ui.render'); await $.store.set(SAVED, one.name).catch(() => undefined) }
    return (
      <Box flexDirection="column">
        <Raster key={clock.key} columns={columns} rows={rows} cells={shown} />
        <Box flexDirection="row" justifyContent="center" width={columns} height={1} backgroundColor="#000000"><Text color="#dddddd">{words()}</Text></Box>
        {lines.map((line, i) => (
          <Box key={`row-${i}`} flexDirection="row" columnGap={2} justifyContent="center" width={columns} height={1} backgroundColor="#000000">
            {line.map(one => one ? <Button key={`look-${one.name}`} plain dimColor={one.name !== face.look.name} onPress={pick(one)}>{one.name}</Button> : <Button key="off" plain dimColor onPress={() => turnOff($, halt)}>Off</Button>)}
          </Box>
        ))}
        <Box width={columns} height={1} backgroundColor="#000000" />
      </Box>
    )
  })
}
