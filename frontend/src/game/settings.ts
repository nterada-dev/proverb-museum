const SETTINGS_KEY = 'proverb-museum.settings'

export function readSoundSetting(): boolean {
  try {
    const rawSettings = window.localStorage.getItem(SETTINGS_KEY)
    if (!rawSettings) return false
    const parsed: unknown = JSON.parse(rawSettings)
    if (typeof parsed !== 'object' || parsed === null) return false
    return (parsed as { soundEnabled?: unknown }).soundEnabled === true
  } catch {
    return false
  }
}

export function writeSoundSetting(soundEnabled: boolean): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ soundEnabled }))
  } catch {
    // Keep the setting usable for the current session if storage is unavailable.
  }
}
