import { type RefObject } from 'react'
import { ratings } from '../model/ratings'
import type { Cycle } from '../model/types'

type SummarySectionProps = {
  cycle: Cycle
  summaryRef: RefObject<HTMLDivElement | null>
  isExporting: boolean
  onExportSummary: () => Promise<void>
  onStartNextCycle: () => void
}

export const SummarySection = ({
  cycle,
  summaryRef,
  isExporting,
  onExportSummary,
  onStartNextCycle,
}: SummarySectionProps) => {
  const completedCount = cycle.checklist.filter((item) => item.completed).length
  const checklistTotal = cycle.checklist.length
  const incompleteItems = cycle.checklist.filter((item) => !item.completed)

  return (
    <section className="section">
      <div className="section-row">
        <h2>Summary</h2>
        <div className="actions">
          <button type="button" onClick={() => void onExportSummary()} disabled={isExporting}>
            {isExporting ? 'Exporting...' : 'Export Summary Image'}
          </button>
          <button type="button" onClick={() => window.print()}>
            Print / Save PDF
          </button>
          <button type="button" onClick={onStartNextCycle}>
            Start Next Cycle
          </button>
        </div>
      </div>

      <div ref={summaryRef} className="summary-card">
        <h3>Cycle Summary</h3>
        <p>
          <strong>Leader:</strong> {cycle.leaderName || '—'}
        </p>
        <p>
          <strong>Start:</strong> {cycle.startDate || '—'} | <strong>End:</strong> {cycle.endDate || '—'}
        </p>
        <p>
          <strong>Completion:</strong> {completedCount} / {checklistTotal}
        </p>

        <h4>Incomplete Items</h4>
        <ul>
          {incompleteItems.length === 0 && <li>None</li>}
          {incompleteItems.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>

        <h4>Ratings</h4>
        <ul>
          {ratings.map((rating) => (
            <li key={rating.key}>
              {rating.label}: {cycle.evaluation[rating.key] ?? '—'}
            </li>
          ))}
        </ul>

        <h4>Improvement Note</h4>
        <p>{cycle.evaluation.improvementNote || '—'}</p>
      </div>
    </section>
  )
}
