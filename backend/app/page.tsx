import { CronService } from '@/lib/cron'

export default function Home() {
  // Initialize cron service when the app starts
  if (typeof window === 'undefined') {
    CronService.initialize()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            GitHub Digest API
          </h1>
          <p className="text-xl text-gray-600">
            Backend service for GitHub activity notifications
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-semibold mb-6">API Endpoints</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900">
                POST /api/subscribe
              </h3>
              <p className="text-gray-600">Subscribe an email to the digest</p>
              <code className="text-sm bg-gray-100 p-2 rounded mt-2 block">
                {`{ "email": "user@example.com" }`}
              </code>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900">
                GET /api/github/timeline
              </h3>
              <p className="text-gray-600">Fetch latest GitHub events</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900">
                POST /api/digest
              </h3>
              <p className="text-gray-600">Manually trigger digest emails</p>
              <code className="text-sm bg-gray-100 p-2 rounded mt-2 block">
                {`{ "action": "trigger_daily" }`}
              </code>
            </div>

            <div className="border-l-4 border-red-500 pl-4">
              <h3 className="text-lg font-semibold text-gray-900">
                POST /api/unsubscribe
              </h3>
              <p className="text-gray-600">Unsubscribe an email</p>
              <code className="text-sm bg-gray-100 p-2 rounded mt-2 block">
                {`{ "email": "user@example.com" }`}
              </code>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Automated Scheduling
            </h3>
            <ul className="text-blue-800 space-y-1">
              <li>• Daily digest: Every day at 9:00 AM</li>
              <li>• Weekly digest: Every Monday at 9:00 AM</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
