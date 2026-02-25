import { ratings } from '../model/ratings'
import type { Cycle, Evaluation } from '../model/types'

type EvaluationFormProps = {
  cycle: Cycle
  onSetEvaluation: (field: keyof Evaluation, value: number | string | null) => void
}

export const EvaluationForm = ({ cycle, onSetEvaluation }: EvaluationFormProps) => {
  return (
    <section className="section">
      <h2>Evaluation (1-5)</h2>
      <div className="grid">
        {ratings.map((rating) => (
          <label key={rating.key}>
            {rating.label}
            <select
              value={cycle.evaluation[rating.key] ?? ''}
              onChange={(event) => onSetEvaluation(rating.key, event.target.value ? Number(event.target.value) : null)}
            >
              <option value="">Select</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </label>
        ))}
      </div>
      <label>
        Improvement Note
        <textarea
          value={cycle.evaluation.improvementNote}
          onChange={(event) => onSetEvaluation('improvementNote', event.target.value.slice(0, 500))}
          rows={3}
          placeholder="What should we improve next cycle?"
        />
      </label>
    </section>
  )
}
