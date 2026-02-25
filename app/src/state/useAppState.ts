import { useEffect, useMemo, useState } from 'react'
import { createChecklistItem, createCycle } from '../model/defaults'
import type { AppData, ChecklistItem, Cycle, Evaluation } from '../model/types'
import { loadAppData, saveAppData } from '../services/storage'

export const useAppState = () => {
  const [data, setData] = useState<AppData>(() => loadAppData())

  const currentCycle = useMemo(
    () => data.cycles.find((cycle) => cycle.id === data.currentCycleId) ?? data.cycles[0],
    [data.cycles, data.currentCycleId],
  )

  useEffect(() => {
    saveAppData(data)
  }, [data])

  const patchCurrentCycle = (updater: (cycle: Cycle) => Cycle) => {
    if (!currentCycle) return

    setData((prev) => ({
      ...prev,
      cycles: prev.cycles.map((cycle) => {
        if (cycle.id !== currentCycle.id) return cycle
        return {
          ...updater(cycle),
          updatedAt: new Date().toISOString(),
        }
      }),
    }))
  }

  const updateMetadata = (field: 'leaderName' | 'startDate' | 'endDate', value: string) => {
    patchCurrentCycle((cycle) => ({ ...cycle, [field]: value }))
  }

  const updateChecklistItem = (itemId: string, updater: (item: ChecklistItem) => ChecklistItem) => {
    patchCurrentCycle((cycle) => ({
      ...cycle,
      checklist: cycle.checklist.map((item) => (item.id === itemId ? updater(item) : item)),
    }))
  }

  const removeChecklistItem = (itemId: string) => {
    const ok = window.confirm('Remove this checklist item?')
    if (!ok) return

    patchCurrentCycle((cycle) => ({
      ...cycle,
      checklist: cycle.checklist.filter((item) => item.id !== itemId),
    }))
  }

  const addChecklistItem = (title: string) => {
    const nextTitle = title.trim()
    if (!nextTitle) return

    patchCurrentCycle((cycle) => ({
      ...cycle,
      checklist: [...cycle.checklist, createChecklistItem(nextTitle)],
    }))
  }

  const setEvaluation = (field: keyof Evaluation, value: number | string | null) => {
    patchCurrentCycle((cycle) => ({
      ...cycle,
      evaluation: {
        ...cycle.evaluation,
        [field]: value,
      },
    }))
  }

  const startNextCycle = () => {
    if (!currentCycle) return
    const ok = window.confirm('Start next cycle? This clears checklist progress and evaluation for the new cycle.')
    if (!ok) return

    const templateTitles = currentCycle.checklist.map((item) => item.title).filter((title) => title.trim().length)
    const nextCycle = createCycle(templateTitles)

    setData((prev) => ({
      ...prev,
      currentCycleId: nextCycle.id,
      cycles: [...prev.cycles, nextCycle],
    }))
  }

  const setCurrentCycleId = (cycleId: string) => {
    setData((prev) => ({ ...prev, currentCycleId: cycleId }))
  }

  return {
    data,
    currentCycle,
    setCurrentCycleId,
    updateMetadata,
    updateChecklistItem,
    removeChecklistItem,
    addChecklistItem,
    setEvaluation,
    startNextCycle,
  }
}
