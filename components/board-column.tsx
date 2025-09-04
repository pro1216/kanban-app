'use client'

import { useMemo } from 'react'
import { CreateTaskDialog } from '@/components/create-task-dialog'
import { useRouter } from 'next/navigation'

interface Task {
  id: string
  title: string
  description: string | null
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  dueDate: Date | null
  position: number
}

interface Column {
  id: string
  title: string
  color: string
  tasks: Task[]
}

interface BoardColumnProps {
  column: Column
  filter: string
}

export function BoardColumn({ column, filter }: BoardColumnProps) {
  const router = useRouter()

  const handleTaskCreated = () => {
    router.refresh()
  }

  // TODO(human)
  // フィルタリングされたタスクを計算するロジックを実装してください
  // filterが空文字列の場合は全てのタスクを表示し、
  // そうでなければタスクのタイトルに部分一致でフィルタリングしてください
  // useMemoを使って効率的にフィルタリングを行い、filteredTasksを返してください
  const filteredTasks = column.tasks

  return (
    <div className="flex-shrink-0 w-80 bg-card rounded-lg border">
      <div 
        className="p-4 border-b font-medium"
        style={{
          borderTopColor: column.color,
          borderTopWidth: '3px',
          borderTopStyle: 'solid'
        }}
      >
        <h3 className="font-semibold">{column.title}</h3>
        <span className="text-sm text-muted-foreground">
          {filteredTasks.length} / {column.tasks.length} タスク
        </span>
      </div>
      
      <div className="p-4 space-y-3 min-h-[200px]">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="p-3 bg-background rounded border hover:shadow-sm transition-shadow"
          >
            <h4 className="font-medium mb-2">{task.title}</h4>
            {task.description && (
              <p className="text-sm text-muted-foreground mb-2">
                {task.description}
              </p>
            )}
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                task.priority === 'URGENT' 
                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  : task.priority === 'HIGH'
                  ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                  : task.priority === 'MEDIUM'
                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              }`}>
                {task.priority}
              </span>
              {task.dueDate && (
                <span>
                  {new Date(task.dueDate).toLocaleDateString('ja-JP')}
                </span>
              )}
            </div>
          </div>
        ))}
        
        {filteredTasks.length === 0 && column.tasks.length > 0 && (
          <div className="text-center text-muted-foreground py-4">
            <p className="text-sm mb-4">フィルタに一致するタスクがありません</p>
          </div>
        )}
        
        {column.tasks.length === 0 && (
          <div className="text-center text-muted-foreground py-4">
            <p className="text-sm mb-4">タスクがありません</p>
          </div>
        )}
        
        <CreateTaskDialog columnId={column.id} onTaskCreated={handleTaskCreated} />
      </div>
    </div>
  )
}