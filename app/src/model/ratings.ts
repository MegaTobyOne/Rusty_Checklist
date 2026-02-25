import type { Evaluation } from './types'

export type RatingField = keyof Pick<
  Evaluation,
  | 'teamEngagement'
  | 'leaderConfidence'
  | 'teamProductivity'
  | 'teamFeedback'
  | 'cycleEfficiency'
  | 'problemResolution'
>

export const ratings: Array<{ key: RatingField; label: string }> = [
  { key: 'teamEngagement', label: 'Team Engagement' },
  { key: 'leaderConfidence', label: 'Leader Confidence' },
  { key: 'teamProductivity', label: 'Team Productivity' },
  { key: 'teamFeedback', label: 'Team Feedback' },
  { key: 'cycleEfficiency', label: 'Cycle Efficiency' },
  { key: 'problemResolution', label: 'Problem Resolution' },
]
