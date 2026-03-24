'use client'

import { useState } from 'react'
import { Send, ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { sendTaskMock } from '@/lib/n8n'
import type { TaskResult } from '@/lib/types'

const agents = [
  'Content Writer',
  'Data Analyst',
  'Email Marketer',
  'SEO Specialist',
  'Social Media Manager',
  'Lead Qualifier',
]

interface TaskFormProps {
  onSubmitting?: () => void
  onResult: (result: TaskResult, task: string, agent: string) => void
}

export function TaskForm({ onSubmitting, onResult }: TaskFormProps) {
  const [task, setTask] = useState('')
  const [agent, setAgent] = useState(agents[0])
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!task.trim()) return

    setLoading(true)
    onSubmitting?.()

    try {
      const result = await sendTaskMock({ task, agent, priority })
      onResult(result, task, agent)
      setTask('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <h2 className="text-sm font-semibold text-gray-900 mb-4">Submit Task</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Describe what you need the agent to do…"
          rows={4}
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 resize-none focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">Agent</label>
            <div className="relative">
              <select
                value={agent}
                onChange={(e) => setAgent(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 pr-8 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 bg-white transition-colors"
              >
                {agents.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">Priority</label>
            <div className="relative">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full appearance-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 pr-8 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 bg-white transition-colors"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <Button
          type="submit"
          loading={loading}
          disabled={!task.trim()}
          className="w-full justify-center"
        >
          <Send size={14} />
          Send Task
        </Button>
      </form>
    </Card>
  )
}
