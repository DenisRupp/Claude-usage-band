// Which parts of the band show and how loud its sounds are: the plugin's userConfig fields.

// What the band shows, as the person chose: the plugin's `userConfig` fields,
// kept in settings.json, drawn in /config and the band's Settings panel.
export type Part = 'limits' | 'context' | 'session' | 'buttons'
export type Shown = Record<Part, boolean>
export const SETTINGS: readonly { field: string; part: Part; label: string }[] = [
  { field: 'showLimits', part: 'limits', label: 'Usage limits and resets' },
  { field: 'showContext', part: 'context', label: 'Context and zone' },
  { field: 'showSession', part: 'session', label: 'Session and thinking' },
  { field: 'showButtons', part: 'buttons', label: 'Buttons' },
]
const ALL_SHOWN: Shown = { limits: true, context: true, session: true, buttons: true }

/** The parts the options show: each one on unless its field is `false`. */
export function shownFrom(options: Readonly<Record<string, unknown>> | undefined, local: Partial<Shown> = {}): Shown {
  const shown = { ...ALL_SHOWN }
  for (const s of SETTINGS) shown[s.part] = local[s.part] ?? options?.[s.field] !== false
  return shown
}

/** How loud the sounds play, softest first: each level's share of the clips' own volume. */
export const SOUND_GAIN = { off: 0, low: 0.25, medium: 0.5, high: 1 } as const
export type SoundLevel = keyof typeof SOUND_GAIN
export const SOUND_LEVELS = Object.keys(SOUND_GAIN) as SoundLevel[]

/** The sound level chosen: a local choice, else the option, else low. */
export function soundFrom(options: Readonly<Record<string, unknown>> | undefined, local: SoundLevel | null = null): SoundLevel {
  return local ?? SOUND_LEVELS.find(l => l === options?.['sound']) ?? 'low'
}
