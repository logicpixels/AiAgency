import { GitBranch, Play, Pause } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { mockWorkflows } from '@/lib/mock-data'

export default function WorkflowsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Workflows', value: mockWorkflows.length },
          { label: 'Active',          value: mockWorkflows.filter((w) => w.status === 'active').length },
          { label: 'Total Runs',      value: mockWorkflows.reduce((s, w) => s + w.runsTotal, 0) },
        ].map(({ label, value }) => (
          <Card key={label}>
            <p className="text-xs font-medium text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </Card>
        ))}
      </div>

      {/* Workflows */}
      <div className="grid gap-4 sm:grid-cols-2">
        {mockWorkflows.map((wf) => (
          <Card key={wf.id} className="flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
                  <GitBranch size={20} className="text-violet-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{wf.name}</p>
                  <p className="text-xs text-gray-500">Last run {wf.lastRun}</p>
                </div>
              </div>
              <Badge variant={wf.status === 'active' ? 'green' : 'gray'} dot>
                {wf.status === 'active' ? 'Active' : 'Inactive'}
              </Badge>
            </div>

            <p className="text-sm text-gray-500 font-mono bg-gray-50 rounded-lg px-3 py-2 text-xs">
              {wf.description}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-gray-50">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>{wf.steps} steps</span>
                <span>{wf.runsTotal} runs</span>
              </div>
              <button className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                {wf.status === 'active' ? (
                  <><Pause size={13} /> Pause</>
                ) : (
                  <><Play size={13} /> Activate</>
                )}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
