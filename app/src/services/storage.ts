import { createCycle } from '../model/defaults'
import type { AppData } from '../model/types'

const STORAGE_KEY = 'rotating-leadership-checklist:v1'
const CURRENT_VERSION = 1

export const loadAppData = (): AppData => {
  const fallbackCycle = createCycle()

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {
        version: CURRENT_VERSION,
        currentCycleId: fallbackCycle.id,
        cycles: [fallbackCycle],
      }
    }

    const parsed = JSON.parse(raw) as AppData
    if (!parsed || !Array.isArray(parsed.cycles) || !parsed.cycles.length) {
      return {
        version: CURRENT_VERSION,
        currentCycleId: fallbackCycle.id,
        cycles: [fallbackCycle],
      }
    }

    const currentCycleId =
      parsed.currentCycleId && parsed.cycles.some((cycle) => cycle.id === parsed.currentCycleId)
        ? parsed.currentCycleId
        : parsed.cycles[0].id

    return {
      version: CURRENT_VERSION,
      currentCycleId,
      cycles: parsed.cycles,
    }
  } catch {
    return {
      version: CURRENT_VERSION,
      currentCycleId: fallbackCycle.id,
      cycles: [fallbackCycle],
    }
  }
}

export const saveAppData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
