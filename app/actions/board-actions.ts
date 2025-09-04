'use server'

import { PrismaClient } from '@prisma/client'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const prisma = new PrismaClient()

const createBoardSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  description: z.string().optional(),
})

const createTaskSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  description: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  dueDate: z.string().optional(),
  columnId: z.string().min(1, 'カラムIDは必須です'),
})

export async function createBoard(formData: FormData) {
  const validatedFields = createBoardSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { title, description } = validatedFields.data

  try {
    const board = await prisma.$transaction(async (tx) => {
      // ボードを作成
      const newBoard = await tx.board.create({
        data: {
          title,
          description: description || undefined,
        },
      })

      // デフォルトのカラムを作成
      const defaultColumns = [
        { title: 'To Do', position: 0, color: '#ef4444' }, // red-500
        { title: 'In Progress', position: 1, color: '#eab308' }, // yellow-500
        { title: 'Done', position: 2, color: '#22c55e' }, // green-500
      ]

      await tx.column.createMany({
        data: defaultColumns.map((column) => ({
          ...column,
          boardId: newBoard.id,
        })),
      })

      return newBoard
    })

    return { success: true, boardId: board.id }
  } catch (error) {
    console.error('Failed to create board:', error)
    return {
      errors: {
        _form: ['ボードの作成に失敗しました'],
      },
    }
  } finally {
    await prisma.$disconnect()
  }
}

export async function createBoardAndRedirect(formData: FormData) {
  const result = await createBoard(formData)
  
  if (result.success) {
    redirect(`/boards/${result.boardId}`)
  }
  
  return result
}

export async function createTask(formData: FormData) {
  const validatedFields = createTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    priority: formData.get('priority'),
    dueDate: formData.get('dueDate'),
    columnId: formData.get('columnId'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { title, description, priority, dueDate, columnId } = validatedFields.data

  try {
    const task = await prisma.$transaction(async (tx) => {
      // 該当カラムの最大position値を取得
      const maxPosition = await tx.task.aggregate({
        _max: { position: true },
        where: { columnId },
      })

      const newPosition = (maxPosition._max.position ?? -1) + 1

      // タスクを作成
      const newTask = await tx.task.create({
        data: {
          title,
          description: description || undefined,
          priority,
          dueDate: dueDate ? new Date(dueDate) : undefined,
          position: newPosition,
          columnId,
        },
      })

      return newTask
    })

    return { success: true, task }
  } catch (error) {
    console.error('Failed to create task:', error)
    return {
      errors: {
        _form: ['タスクの作成に失敗しました'],
      },
    }
  } finally {
    await prisma.$disconnect()
  }
}