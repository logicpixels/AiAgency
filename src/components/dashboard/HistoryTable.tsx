import { clsx } from 'clsx'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { TaskHistoryItem, TaskStatus } from '@/lib/types'

const statusConfig: Record<TaskStatus, { label: string; variant: 'green' | 'yellow' | 'red' | 'blue' | 'gray' }> = {
  completed: { label: 'Completed', variant: 'green' },
  running:   { label: 'Running',   variant: 'blue' },
  pending:   { label: 'Pending',   variant: 'yellow' },
  failed:    { label: 'Failed',    variant: 'red' },
}

interface HistoryTableProps {
  items: TaskHistoryItem[]
  maxRows?: number
}

export function HistoryTable({ items, maxRows }: HistoryTableProps) {
  const rows = maxRows ? items.slice(0, maxRows) : items

  return (
    <Card padding="none">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-900">Recent Tasks</h2>
        <span className="text-xs text-gray-400">{items.length} total</span>
      </div>
      <div className="divide-y divide-gray-50">
        {rows.map((item) => {
          const cfg = statusConfig[item.status]
          return (
            <div key={item.id} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 px-6 py-4 hover:bg-gray-50/50 transition-colors">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.task}</p>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
                  <span>{item.agent}</span>
                  <span>·</span>
                  <span>{item.createdAt}</span>
                  {item.duration && item.duration !== '—' && (
                    <>
                      <span>·</span>
                      <span>{item.duration}</span>
                    </>
                  )}
                </div>
                {item.result && (
                  <p className="mt-1 text-xs text-gray-400 truncate max-w-xl">{item.result}</p>
                )}
              </div>
              <div className="flex items-start sm:items-center">
                <Badge variant={cfg.variant} dot>
                  {cfg.label}
                </Badge>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
