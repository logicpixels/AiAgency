import type { TaskResult } from './types'

const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://your-n8n-instance.com/webhook/ai-agency'

export interface TaskPayload {
  task: string
  agent: string
  priority: 'low' | 'medium' | 'high'
}

export async function sendTaskToN8n(payload: TaskPayload): Promise<TaskResult> {
  const startTime = Date.now()

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
        source: 'ai-agency-dashboard',
      }),
    })

    const executionTime = Date.now() - startTime

    if (!response.ok) {
      return {
        success: false,
        error: `Webhook returned ${response.status}: ${response.statusText}`,
        executionTime,
      }
    }

    const data = await response.json()

    return {
      success: true,
      data: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
      executionTime,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      executionTime: Date.now() - startTime,
    }
  }
}

// Mock implementation for development/demo
export async function sendTaskMock(payload: TaskPayload): Promise<TaskResult> {
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000))

  const mockResults: Record<string, string> = {
    'Content Writer': 'Draft created successfully. 800-word article with SEO meta description ready for review.',
    'Data Analyst': 'Analysis complete. Key metrics extracted and summary report generated.',
    'Email Marketer': 'Email sequence drafted. 3 variations created with subject line scoring.',
    'SEO Specialist': 'Keyword research complete. 40 opportunities identified across 3 difficulty tiers.',
    'Social Media Manager': '10 post captions generated. Hashtag suggestions included.',
    'Lead Qualifier': 'Leads scored. 8 high-priority contacts flagged for immediate follow-up.',
  }

  const result = mockResults[payload.agent] || 'Task completed successfully.'

  return {
    success: true,
    data: result,
    executionTime: 1500 + Math.floor(Math.random() * 1000),
  }
}
