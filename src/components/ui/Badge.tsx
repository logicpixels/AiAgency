import { clsx } from 'clsx'

type Variant = 'green' | 'yellow' | 'red' | 'blue' | 'gray' | 'purple'

const variants: Record<Variant, string> = {
  green:  'bg-emerald-50 text-emerald-700 ring-emerald-200',
  yellow: 'bg-amber-50 text-amber-700 ring-amber-200',
  red:    'bg-red-50 text-red-700 ring-red-200',
  blue:   'bg-blue-50 text-blue-700 ring-blue-200',
  gray:   'bg-gray-100 text-gray-600 ring-gray-200',
  purple: 'bg-violet-50 text-violet-700 ring-violet-200',
}

interface BadgeProps {
  children: React.ReactNode
  variant?: Variant
  dot?: boolean
  className?: string
}

export function Badge({ children, variant = 'gray', dot = false, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        variants[variant],
        className
      )}
    >
      {dot && (
        <span className={clsx('h-1.5 w-1.5 rounded-full', {
          'bg-emerald-500': variant === 'green',
          'bg-amber-500':   variant === 'yellow',
          'bg-red-500':     variant === 'red',
          'bg-blue-500':    variant === 'blue',
          'bg-gray-400':    variant === 'gray',
          'bg-violet-500':  variant === 'purple',
        })} />
      )}
      {children}
    </span>
  )
}
