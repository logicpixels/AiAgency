import { CheckCircle, XCircle, Clock, Zap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { clsx } from 'clsx'
import type { TaskResult } from '@/lib/types'

interface ResultsPanelProps {
  result: TaskResult | null
  task?: string
  agent?: string
  loading?: boolean
}

export function ResultsPanel({ result, task, agent, loading }: ResultsPanelProps) {
  if (loading) {
    return (
      <Card className="flex flex-col items-center justify-center py-10 gap-3">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-50">
          <svg className="animate-spin h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
        <p className="text-sm text-gray-500 font-medium">Agent is processing your task…</p>
      </Card>
    )
  }

  if (!result) {
    return (
      <Card className="flex flex-col items-center justify-center py-10 gap-2 border-dashed">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
          <Zap size={18} className="text-gray-400" />
        </div>
        <p className="text-sm font-medium text-gray-500">Results will appear here</p>
        <p className="text-xs text-gray-400 text-center max-w-xs">
          Submit a task to see the agent&apos;s response in real time.
        </p>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-900">Result</h2>
        <div className="flex items-center gap-1.5">
          {result.executionTime && (
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={11} />
              {(result.executionTime / 1000).toFixed(1)}s
            </span>
          )}
          {result.success ? (
            <CheckCircle size={16} className="text-emerald-500" />
          ) : (
            <XCircle size={16} className="text-red-500" />
          )}
        </div>
      </div>

      {task && (
        <div className="mb-3 rounded-lg bg-gray-50 px-3 py-2.5">
          <p className="text-xs font-medium text-gray-500 mb-0.5">Task</p>
          <p className="text-sm text-gray-700">{task}</p>
          {agent && <p className="mt-1 text-xs text-indigo-600 font-medium">{agent}</p>}
        </div>
      )}

      <div
        className={clsx(
          'rounded-lg px-3 py-2.5 text-sm leading-relaxed',
          result.success
            ? 'bg-emerald-50 text-emerald-800'
            : 'bg-red-50 text-red-700'
        )}
      >
        {result.success ? result.data : result.error}
      </div>
    </Card>
  )
}
