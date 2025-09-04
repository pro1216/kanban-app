import { CreateBoardDialog } from '@/components/create-board-dialog'
import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

export default async function Home() {
  const boards = await prisma.board.findMany({
    orderBy: { updatedAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Kanban Board</h1>
            <CreateBoardDialog />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {boards.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl text-muted-foreground mb-4">
              まだボードがありません
            </h2>
            <p className="text-muted-foreground mb-6">
              最初のボードを作成してカンバンボードを始めましょう
            </p>
            <CreateBoardDialog>
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium">
                最初のボードを作成
              </button>
            </CreateBoardDialog>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-semibold mb-6">あなたのボード</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boards.map((board) => (
                <Link
                  key={board.id}
                  href={`/boards/${board.id}`}
                  className="block p-6 bg-card border rounded-lg hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg font-medium mb-2">{board.title}</h3>
                  {board.description && (
                    <p className="text-muted-foreground text-sm">
                      {board.description}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-4">
                    作成日: {board.createdAt.toLocaleDateString('ja-JP')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
