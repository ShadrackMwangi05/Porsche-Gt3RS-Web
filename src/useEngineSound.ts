import { useCallback, useEffect, useRef, useState } from 'react'

const recording = `${import.meta.env.BASE_URL}media/porsche-911-gt3rs-engine.mp3`

// In/out points in the supplied recording. The track cue is a rev excerpt,
// not on-track field audio. No suitable idle recording was supplied.
const cues: Partial<Record<number, [start: number, end: number, level: number, attack: number, release: number]>> = {
  1: [0, 2.35, .23, .45, .8],
  2: [8.75, 11.1, .36, .3, .75],
  4: [0, 7.9, .76, .45, 1.35],
  6: [0, 4.75, .92, .7, 1.3],
  8: [12.9, 15.2, .33, .27, .85],
}

type Voice = { source: AudioBufferSourceNode; gain: GainNode; end: number }
type Engine = {
  context: AudioContext
  master: GainNode
  buffer?: Promise<AudioBuffer>
  resume?: Promise<void>
  fetch?: AbortController
  voice?: Voice
  quietUntil: number
}

export function useEngineSound(chapter: number, enabled: boolean, volume: number) {
  const [status, setStatus] = useState('')
  const [replay, setReplay] = useState(0)
  const handledReplay = useRef(0)
  const engine = useRef<Engine | null>(null)
  const heard = useRef(new Set<number>())
  const request = useRef(0)
  const level = useRef(volume)

  const stop = useCallback((fade = .24) => {
    ++request.current
    const audio = engine.current
    const voice = audio?.voice
    if (!audio || !voice) return
    const now = audio.context.currentTime
    const end = audio.context.state === 'running' ? Math.max(now, Math.min(now + fade, voice.end)) : now
    voice.gain.gain.cancelAndHoldAtTime(now)
    voice.gain.gain.linearRampToValueAtTime(0, end)
    voice.source.stop(end)
    voice.end = end
    audio.quietUntil = end
    audio.voice = undefined
  }, [])

  const bufferFor = useCallback((audio: Engine) => {
    if (!audio.buffer) {
      audio.fetch = new AbortController()
      audio.buffer = fetch(recording, { signal: audio.fetch.signal })
        .then(response => {
          if (!response.ok) throw new Error(`Audio request: ${response.status}`)
          return response.arrayBuffer()
        })
        .then(bytes => audio.context.decodeAudioData(bytes))
        .catch(error => { audio.buffer = undefined; throw error })
    }
    return audio.buffer
  }, [])

  const unlock = useCallback(() => {
    setStatus('')
    try {
      if (!engine.current) {
        const context = new AudioContext()
        const master = context.createGain()
        master.gain.value = level.current
        master.connect(context.destination)
        engine.current = { context, master, quietUntil: 0 }
      }
      const audio = engine.current
      // Called from the user's button press, never on mount or from scrolling.
      audio.resume = audio.context.resume().catch(() => {
        if (engine.current === audio) setStatus('Sound could not start. Turn it off and on to try again.')
      })
      void bufferFor(audio).catch(() => {
        if (engine.current === audio) setStatus('The engine recording could not load. Try again.')
      })
    } catch {
      setStatus('Engine audio is unavailable in this browser.')
    }
  }, [bufferFor])

  const play = useCallback(async (section: number) => {
    const audio = engine.current
    const cue = cues[section]
    if (!audio || !cue || document.hidden) return
    stop()
    const token = request.current
    try {
      const [buffer] = await Promise.all([bufferFor(audio), audio.resume])
      if (token !== request.current || engine.current !== audio || document.hidden) return
      if (audio.context.state !== 'running') {
        setStatus('Sound is paused by the browser. Use the sound control to try again.')
        return
      }
      const [offset, out, intensity, attack, release] = cue
      const duration = Math.min(buffer.duration, out) - offset
      if (duration <= attack + release) throw new Error('Audio excerpt is unavailable')
      const start = Math.max(audio.context.currentTime, audio.quietUntil) + .015
      const end = start + duration
      const gain = audio.context.createGain()
      const source = audio.context.createBufferSource()
      source.buffer = buffer
      source.connect(gain).connect(audio.master)
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(intensity, start + attack)
      gain.gain.setValueAtTime(intensity, end - release)
      gain.gain.linearRampToValueAtTime(0, end)
      const voice = { source, gain, end }
      audio.voice = voice
      source.onended = () => {
        source.disconnect()
        gain.disconnect()
        if (audio.voice === voice) audio.voice = undefined
      }
      source.start(start, offset, duration)
      heard.current.add(section)
      setStatus('')
    } catch {
      if (token === request.current) setStatus('The engine recording could not play. Try again.')
    }
  }, [bufferFor, stop])

  useEffect(() => {
    level.current = volume
    const audio = engine.current
    if (audio) audio.master.gain.setTargetAtTime(volume, audio.context.currentTime, .04)
  }, [volume])

  useEffect(() => {
    let timer: number | undefined
    const manual = enabled && chapter === 4 && replay !== handledReplay.current
    if (manual) handledReplay.current = replay
    if (enabled && cues[chapter] && (manual || !heard.current.has(chapter))) {
      // Let the viewport settle; fleeting boundary crossings never trigger a cue.
      timer = window.setTimeout(() => void play(chapter), manual ? 0 : chapter === 1 ? 150 : 700)
    }
    return () => { window.clearTimeout(timer); stop() }
  }, [chapter, enabled, play, replay, stop])

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) stop(0) }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      stop(0)
      const audio = engine.current
      engine.current = null
      audio?.fetch?.abort()
      if (audio) void audio.context.close().catch(() => {})
    }
  }, [stop])

  const preview = useCallback(() => {
    unlock()
    setReplay(value => value + 1)
  }, [unlock])

  return { status, unlock, stop, preview }
}
