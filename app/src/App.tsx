import { useRef, useState } from 'react'
import './App.css'
import { ChecklistSection } from './components/ChecklistSection'
import { CycleForm } from './components/CycleForm'
import { EvaluationForm } from './components/EvaluationForm'
import { HistoryList } from './components/HistoryList'
import { SummarySection } from './components/SummarySection'
import { exportNodeAsPng } from './services/exportImage'
import { useAppState } from './state/useAppState'
import { useTheme } from './state/useTheme'

function App() {
  const { data, currentCycle, setCurrentCycleId, updateMetadata, updateChecklistItem, removeChecklistItem, addChecklistItem, setEvaluation, startNextCycle } =
    useAppState()
  const { theme, toggleTheme } = useTheme()
  const [isExporting, setIsExporting] = useState(false)
  const summaryRef = useRef<HTMLDivElement | null>(null)

  const exportSummary = async () => {
    if (!summaryRef.current || !currentCycle) return

    try {
      setIsExporting(true)
      await exportNodeAsPng(summaryRef.current, `cycle-summary-${currentCycle.id}.png`)
    } finally {
      setIsExporting(false)
    }
  }

  if (!currentCycle) return null

  return (
    <main className="page">
      <header className="section">
        <div className="section-row">
          <h1>Rotating Leadership Checklist</h1>
          <button type="button" onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
        <p className="subtitle">Track one cycle at a time, then export evidence and hand over cleanly.</p>
        <p className="terminal-status" role="status" aria-live="polite">
          SYS://NODE ACTIVE · STORAGE://LOCAL_BROWSER · MODE://{theme.toUpperCase()}
        </p>
        <p className="notice-text">
          Local-only storage: this app saves data in your current browser only. Avoid typing or saving sensitive,
          confidential, or regulated information.
        </p>
      </header>

      <CycleForm cycle={currentCycle} onUpdateMetadata={updateMetadata} />

      <ChecklistSection
        cycle={currentCycle}
        onUpdateItem={updateChecklistItem}
        onRemoveItem={removeChecklistItem}
        onAddItem={addChecklistItem}
      />

      <EvaluationForm cycle={currentCycle} onSetEvaluation={setEvaluation} />

      <SummarySection
        cycle={currentCycle}
        summaryRef={summaryRef}
        isExporting={isExporting}
        onExportSummary={exportSummary}
        onStartNextCycle={startNextCycle}
      />

      <HistoryList cycles={data.cycles} currentCycleId={currentCycle.id} onOpenCycle={setCurrentCycleId} />
    </main>
  )
}

export default App
