import { createCycle } from '../model/defaults'
import { loadAppData, saveAppData } from './storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('creates fallback data when storage is empty', () => {
    const loaded = loadAppData()

    expect(loaded.cycles.length).toBe(1)
    expect(loaded.currentCycleId).toBe(loaded.cycles[0].id)
  })

  it('saves and loads persisted app data', () => {
    const cycle = createCycle(['One'])
    cycle.leaderName = 'Taylor'

    saveAppData({
      version: 1,
      currentCycleId: cycle.id,
      cycles: [cycle],
    })

    const loaded = loadAppData()
    expect(loaded.cycles[0].leaderName).toBe('Taylor')
    expect(loaded.currentCycleId).toBe(cycle.id)
  })
})
