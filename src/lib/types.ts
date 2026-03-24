export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed'
export type AgentStatus = 'active' | 'idle' | 'offline'
export type ProjectStatus = 'active' | 'paused' | 'completed'

export interface TaskHistoryItem {
  id: string
  task: string
  agent: string
  status: TaskStatus
  result?: string
  createdAt: string
  duration?: string
}

export interface Agent {
  id: string
  name: string
  description: string
  status: AgentStatus
  tasksCompleted: number
  successRate: number
  lastActive: string
}

export interface Workflow {
  id: string
  name: string
  description: string
  steps: number
  lastRun: string
  status: 'active' | 'inactive'
  runsTotal: number
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  progress: number
  tasksTotal: number
  tasksDone: number
  agent: string
  createdAt: string
}

export interface TaskResult {
  success: boolean
  data?: string
  error?: string
  executionTime?: number
}
