import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* n8n Webhook */}
      <Card>
        <h2 className="text-sm font-semibold text-gray-900 mb-1">n8n Webhook</h2>
        <p className="text-xs text-gray-500 mb-4">
          Tasks submitted from the dashboard are sent to this URL.
        </p>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Webhook URL</label>
            <input
              type="url"
              defaultValue={process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ?? ''}
              placeholder="https://your-n8n-instance.com/webhook/ai-agency"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="primary" size="sm">Save</Button>
            <Button variant="secondary" size="sm">Test Connection</Button>
          </div>
        </div>
      </Card>

      {/* General */}
      <Card>
        <h2 className="text-sm font-semibold text-gray-900 mb-1">General</h2>
        <p className="text-xs text-gray-500 mb-4">Basic workspace settings.</p>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Agency Name</label>
            <input
              type="text"
              defaultValue="AI Agency"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Admin Email</label>
            <input
              type="email"
              defaultValue="admin@aiagency.com"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
          </div>
          <Button variant="primary" size="sm">Save Changes</Button>
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <h2 className="text-sm font-semibold text-gray-900 mb-1">Notifications</h2>
        <p className="text-xs text-gray-500 mb-4">Choose when to be notified.</p>
        <div className="space-y-3">
          {[
            { label: 'Task completed', desc: 'When an agent finishes a task' },
            { label: 'Task failed',    desc: 'When a task returns an error' },
            { label: 'Agent offline',  desc: 'When an agent goes offline' },
          ].map(({ label, desc }) => (
            <label key={label} className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-sm font-medium text-gray-900">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Danger zone */}
      <Card>
        <h2 className="text-sm font-semibold text-red-600 mb-1">Danger Zone</h2>
        <p className="text-xs text-gray-500 mb-4">Irreversible actions. Proceed with caution.</p>
        <div className="flex gap-2">
          <Button variant="danger" size="sm">Clear History</Button>
          <Button variant="secondary" size="sm">Reset to Defaults</Button>
        </div>
      </Card>
    </div>
  )
}
