import type { ChecklistItem, Cycle, Evaluation } from './types'

const defaultChecklistTitles = [
  'Prepare for meetings — review backlog, identify key priorities/blockers.',
  'Facilitate stand-up — keep focused, ensure all voices are heard, capture follow-ups.',
  'Update task/sprint board — add/assign items and keep board current.',
  'Check blockers — follow up impediments, escalate, and remove obstacles.',
  'Communicate progress — share updates with stakeholders/team.',
  'Encourage collaboration — foster peer support and open communication.',
  'Prepare handover — document key points and brief next leader.',
]

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const createEmptyEvaluation = (): Evaluation => ({
  teamEngagement: null,
  leaderConfidence: null,
  teamProductivity: null,
  teamFeedback: null,
  cycleEfficiency: null,
  problemResolution: null,
  improvementNote: '',
})

export const createChecklistItem = (title: string): ChecklistItem => ({
  id: createId(),
  title,
  notes: '',
  completed: false,
})

export const createChecklistFromTitles = (titles: string[]) =>
  titles.filter(Boolean).map((title) => createChecklistItem(title.trim()))

export const createDefaultChecklist = () =>
  defaultChecklistTitles.map((title) => createChecklistItem(title))

export const createCycle = (checklistTitles?: string[]): Cycle => {
  const now = new Date().toISOString()
  return {
    id: createId(),
    leaderName: '',
    startDate: '',
    endDate: '',
    checklist: checklistTitles?.length
      ? createChecklistFromTitles(checklistTitles)
      : createDefaultChecklist(),
    evaluation: createEmptyEvaluation(),
    createdAt: now,
    updatedAt: now,
  }
}
