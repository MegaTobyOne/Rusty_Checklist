import type { Cycle } from '../model/types'

type HistoryListProps = {
  cycles: Cycle[]
  currentCycleId: string
  onOpenCycle: (cycleId: string) => void
}

export const HistoryList = ({ cycles, currentCycleId, onOpenCycle }: HistoryListProps) => {
  return (
    <section className="section">
      <h2>Local Cycle History</h2>
      <ul className="history">
        {[...cycles]
          .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
          .map((cycle) => (
            <li key={cycle.id}>
              <div>
                <strong>{cycle.leaderName || 'Unnamed Leader'}</strong>
                <div className="small-text">
                  {cycle.startDate || 'No start'} → {cycle.endDate || 'No end'}
                </div>
              </div>
              <button type="button" onClick={() => onOpenCycle(cycle.id)} disabled={cycle.id === currentCycleId}>
                {cycle.id === currentCycleId ? 'Current' : 'Open'}
              </button>
            </li>
          ))}
      </ul>
    </section>
  )
}
