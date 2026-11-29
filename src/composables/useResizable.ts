import { ref } from 'vue'

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function useStoredSize(key: string, initial: number) {
  let start = initial
  try {
    const stored = Number(localStorage.getItem(key))
    if (stored > 0) start = stored
  } catch {
    /* Preferences are optional when browser storage is unavailable. */
  }
  const size = ref(start)
  const set = (value: number) => {
    size.value = value
    try {
      localStorage.setItem(key, String(value))
    } catch {
      /* Preferences are optional when browser storage is unavailable. */
    }
  }
  return { size, set }
}
