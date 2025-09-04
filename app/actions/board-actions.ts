'use server'

import { PrismaClient } from '@prisma/client'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const prisma = new PrismaClient()

const createBoardSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  description: z.string().optional(),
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