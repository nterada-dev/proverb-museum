export const SFX_SETTING_KEY = 'proverb-museum:sfx-setting'

export function readSoundSetting(): boolean {
  try {
    const rawSettings = window.localStorage.getItem(SFX_SETTING_KEY)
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
    window.localStorage.setItem(SFX_SETTING_KEY, JSON.stringify({ soundEnabled }))
  } catch {
    // Keep the setting usable for the current session if storage is unavailable.
  }
}
