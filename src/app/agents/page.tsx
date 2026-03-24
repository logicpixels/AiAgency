import { Bot, CheckCircle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { mockAgents } from '@/lib/mock-data'
import type { AgentStatus } from '@/lib/types'

const statusConfig: Record<AgentStatus, { label: string; variant: 'green' | 'yellow' | 'gray' }> = {
  active:  { label: 'Active',  variant: 'green' },
  idle:    { label: 'Idle',    variant: 'yellow' },
  offline: { label: 'Offline', variant: 'gray' },
}

export default function AgentsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Agents',  value: mockAgents.length },
          { label: 'Active',        value: mockAgents.filter((a) => a.status === 'active').length },
          { label: 'Tasks Today',   value: mockAgents.reduce((s, a) => s + a.tasksCompleted, 0).toLocaleString() },
        ].map(({ label, value }) => (
          <Card key={label}>
            <p className="text-xs font-medium text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </Card>
        ))}
      </div>

      {/* Agents grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {mockAgents.map((agent) => {
          const cfg = statusConfig[agent.status]
          return (
            <Card key={agent.id} className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                    <Bot size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{agent.name}</p>
                    <p className="text-xs text-gray-500">Last active {agent.lastActive}</p>
                  </div>
                </div>
                <Badge variant={cfg.variant} dot>{cfg.label}</Badge>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">{agent.description}</p>

              <div className="grid grid-cols-2 gap-3 pt-1 border-t border-gray-50">
                <div>
                  <p className="text-xs text-gray-500">Tasks done</p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900">{agent.tasksCompleted.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Success rate</p>
                  <div className="mt-0.5 flex items-center gap-1">
                    <CheckCircle size={13} className="text-emerald-500" />
                    <p className="text-sm font-semibold text-gray-900">{agent.successRate}%</p>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
