import { createCycle } from './defaults'

describe('createCycle', () => {
  it('creates a cycle with default checklist items', () => {
    const cycle = createCycle()

    expect(cycle.checklist).toHaveLength(7)
    expect(cycle.evaluation.teamEngagement).toBeNull()
    expect(cycle.evaluation.improvementNote).toBe('')
  })

  it('uses provided checklist titles for template creation', () => {
    const cycle = createCycle(['Task A', 'Task B'])

    expect(cycle.checklist).toHaveLength(2)
    expect(cycle.checklist[0].title).toBe('Task A')
    expect(cycle.checklist[1].title).toBe('Task B')
  })
})
