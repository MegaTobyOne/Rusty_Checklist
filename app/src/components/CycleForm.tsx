import type { Cycle } from '../model/types'

type CycleFormProps = {
  cycle: Cycle
  onUpdateMetadata: (field: 'leaderName' | 'startDate' | 'endDate', value: string) => void
}

export const CycleForm = ({ cycle, onUpdateMetadata }: CycleFormProps) => {
  return (
    <section className="section">
      <h2>Cycle Metadata</h2>
      <div className="grid">
        <label>
          Leader Name
          <input
            value={cycle.leaderName}
            onChange={(event) => onUpdateMetadata('leaderName', event.target.value)}
            placeholder="Enter leader name"
          />
        </label>
        <label>
          Start Date
          <input
            type="date"
            value={cycle.startDate}
            onChange={(event) => onUpdateMetadata('startDate', event.target.value)}
          />
        </label>
        <label>
          End Date
          <input
            type="date"
            value={cycle.endDate}
            onChange={(event) => onUpdateMetadata('endDate', event.target.value)}
          />
        </label>
      </div>
    </section>
  )
}
