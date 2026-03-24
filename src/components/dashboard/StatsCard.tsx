import { clsx } from 'clsx'
import { Card } from '@/components/ui/Card'
import type { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  label: string
  value: string | number
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
}

export function StatsCard({
  label,
  value,
  change,
  changeType = 'up',
  icon: Icon,
  iconColor = 'text-indigo-600',
  iconBg = 'bg-indigo-50',
}: StatsCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
          <p className="mt-1.5 text-2xl font-semibold text-gray-900">{value}</p>
          {change && (
            <p
              className={clsx('mt-1 text-xs font-medium', {
                'text-emerald-600': changeType === 'up',
                'text-red-500':     changeType === 'down',
                'text-gray-500':    changeType === 'neutral',
              })}
            >
              {changeType === 'up' && '↑ '}
              {changeType === 'down' && '↓ '}
              {change}
            </p>
          )}
        </div>
        <div className={clsx('flex-shrink-0 rounded-xl p-2.5', iconBg)}>
          <Icon className={clsx('h-5 w-5', iconColor)} />
        </div>
      </div>
    </Card>
  )
}
