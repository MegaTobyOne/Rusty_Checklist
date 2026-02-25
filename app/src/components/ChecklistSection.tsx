import { useState } from 'react'
import type { ChecklistItem, Cycle } from '../model/types'

type ChecklistSectionProps = {
  cycle: Cycle
  onUpdateItem: (itemId: string, updater: (item: ChecklistItem) => ChecklistItem) => void
  onRemoveItem: (itemId: string) => void
  onAddItem: (title: string) => void
}

export const ChecklistSection = ({ cycle, onUpdateItem, onRemoveItem, onAddItem }: ChecklistSectionProps) => {
  const [newItemTitle, setNewItemTitle] = useState('')

  const completedCount = cycle.checklist.filter((item) => item.completed).length
  const checklistTotal = cycle.checklist.length

  const handleAddItem = () => {
    onAddItem(newItemTitle)
    setNewItemTitle('')
  }

  return (
    <section className="section">
      <div className="section-row">
        <h2>Checklist</h2>
        <strong>
          {completedCount} / {checklistTotal} complete
        </strong>
      </div>

      <div className="new-item-row">
        <input
          value={newItemTitle}
          onChange={(event) => setNewItemTitle(event.target.value)}
          placeholder="Add checklist item"
          aria-label="Add checklist item"
        />
        <button type="button" onClick={handleAddItem} disabled={!newItemTitle.trim()}>
          Add
        </button>
      </div>

      <ul className="checklist">
        {cycle.checklist.map((item) => (
          <li key={item.id} className="checklist-item">
            <div className="item-title-row">
              <label className="checkbox-label">
                <input
                  className="checkbox-input"
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => onUpdateItem(item.id, (prev) => ({ ...prev, completed: !prev.completed }))}
                />
                <input
                  className="title-input"
                  value={item.title}
                  onChange={(event) => onUpdateItem(item.id, (prev) => ({ ...prev, title: event.target.value }))}
                  aria-label="Checklist title"
                />
              </label>
              <button type="button" onClick={() => onRemoveItem(item.id)} className="danger-button">
                Remove
              </button>
            </div>
            <textarea
              value={item.notes}
              onChange={(event) => onUpdateItem(item.id, (prev) => ({ ...prev, notes: event.target.value.slice(0, 300) }))}
              placeholder="Optional notes"
              rows={2}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
