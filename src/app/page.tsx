'use client'

import { useState } from 'react'
import { Bot, CheckCircle, Zap, Clock } from 'lucide-react'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { TaskForm } from '@/components/dashboard/TaskForm'
import { ResultsPanel } from '@/components/dashboard/ResultsPanel'
import { HistoryTable } from '@/components/dashboard/HistoryTable'
import { mockHistory } from '@/lib/mock-data'
import type { TaskResult, TaskHistoryItem } from '@/lib/types'

export default function DashboardPage() {
  const [result, setResult] = useState<TaskResult | null>(null)
  const [lastTask, setLastTask] = useState<string>()
  const [lastAgent, setLastAgent] = useState<string>()
  const [resultLoading, setResultLoading] = useState(false)
  const [history, setHistory] = useState<TaskHistoryItem[]>(mockHistory)

  function handleResult(r: TaskResult, task: string, agent: string) {
    setResult(r)
    setLastTask(task)
    setLastAgent(agent)
    setResultLoading(false)

    const newItem: TaskHistoryItem = {
      id: String(Date.now()),
      task,
      agent,
      status: r.success ? 'completed' : 'failed',
      result: r.success ? r.data : r.error,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      }),
      duration: r.executionTime ? `${(r.executionTime / 1000).toFixed(1)}s` : '—',
    }
    setHistory((prev) => [newItem, ...prev])
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard
          label="Tasks Completed"
          value="1,284"
          change="12% this week"
          changeType="up"
          icon={CheckCircle}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-50"
        />
        <StatsCard
          label="Active Agents"
          value="3"
          change="of 6 total"
          changeType="neutral"
          icon={Bot}
          iconColor="text-indigo-600"
          iconBg="bg-indigo-50"
        />
        <StatsCard
          label="Avg Response"
          value="24s"
          change="3s faster than last week"
          changeType="up"
          icon={Zap}
          iconColor="text-amber-600"
          iconBg="bg-amber-50"
        />
        <StatsCard
          label="Queue"
          value="7"
          change="2 running now"
          changeType="neutral"
          icon={Clock}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
        />
      </div>

      {/* Task form + results */}
      <div className="grid gap-4 lg:grid-cols-2">
        <TaskForm
          onSubmitting={() => { setResultLoading(true); setResult(null) }}
          onResult={handleResult}
        />
        <ResultsPanel result={result} task={lastTask} agent={lastAgent} loading={resultLoading} />
      </div>

      {/* History */}
      <HistoryTable items={history} maxRows={6} />
    </div>
  )
}
