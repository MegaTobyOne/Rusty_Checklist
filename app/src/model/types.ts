export type ChecklistItem = {
  id: string
  title: string
  notes: string
  completed: boolean
}

export type Evaluation = {
  teamEngagement: number | null
  leaderConfidence: number | null
  teamProductivity: number | null
  teamFeedback: number | null
  cycleEfficiency: number | null
  problemResolution: number | null
  improvementNote: string
}

export type Cycle = {
  id: string
  leaderName: string
  startDate: string
  endDate: string
  checklist: ChecklistItem[]
  evaluation: Evaluation
  createdAt: string
  updatedAt: string
}

export type AppData = {
  version: number
  currentCycleId: string | null
  cycles: Cycle[]
}
