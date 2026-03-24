import { HistoryTable } from '@/components/dashboard/HistoryTable'
import { mockHistory } from '@/lib/mock-data'

export default function HistoryPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Tasks',  value: mockHistory.length },
          { label: 'Completed',    value: mockHistory.filter((h) => h.status === 'completed').length },
          { label: 'Running',      value: mockHistory.filter((h) => h.status === 'running').length },
          { label: 'Failed',       value: mockHistory.filter((h) => h.status === 'failed').length },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-medium text-gray-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </div>
        ))}
      </div>

      <HistoryTable items={mockHistory} />
    </div>
  )
}
