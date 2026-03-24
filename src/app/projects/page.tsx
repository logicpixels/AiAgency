import { FolderOpen } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { mockProjects } from '@/lib/mock-data'
import type { ProjectStatus } from '@/lib/types'
import { clsx } from 'clsx'

const statusConfig: Record<ProjectStatus, { label: string; variant: 'green' | 'yellow' | 'gray' | 'blue' }> = {
  active:    { label: 'Active',    variant: 'blue' },
  paused:    { label: 'Paused',    variant: 'yellow' },
  completed: { label: 'Completed', variant: 'green' },
}

export default function ProjectsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Projects', value: mockProjects.length },
          { label: 'Active',         value: mockProjects.filter((p) => p.status === 'active').length },
          { label: 'Completed',      value: mockProjects.filter((p) => p.status === 'completed').length },
        ].map(({ label, value }) => (
          <Card key={label}>
            <p className="text-xs font-medium text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </Card>
        ))}
      </div>

      {/* Projects */}
      <div className="grid gap-4 sm:grid-cols-2">
        {mockProjects.map((project) => {
          const cfg = statusConfig[project.status]
          return (
            <Card key={project.id} className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    <FolderOpen size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{project.name}</p>
                    <p className="text-xs text-gray-500">Created {project.createdAt}</p>
                  </div>
                </div>
                <Badge variant={cfg.variant} dot>{cfg.label}</Badge>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Progress</span>
                  <span className="font-medium text-gray-900">{project.tasksDone} / {project.tasksTotal} tasks</span>
                </div>
                <ProgressBar
                  value={project.progress}
                  color={project.status === 'completed' ? 'emerald' : project.status === 'paused' ? 'amber' : 'indigo'}
                />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{project.agent}</span>
                  <span className={clsx('font-medium', {
                    'text-indigo-600':  project.status === 'active',
                    'text-emerald-600': project.status === 'completed',
                    'text-amber-600':   project.status === 'paused',
                  })}>
                    {project.progress}%
                  </span>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
