import { clsx } from 'clsx'

interface ProgressBarProps {
  value: number
  className?: string
  color?: 'indigo' | 'emerald' | 'amber'
}

export function ProgressBar({ value, className, color = 'indigo' }: ProgressBarProps) {
  const colors = {
    indigo:  'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber:   'bg-amber-500',
  }

  return (
    <div className={clsx('h-1.5 w-full rounded-full bg-gray-100', className)}>
      <div
        className={clsx('h-1.5 rounded-full transition-all duration-500', colors[color])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
