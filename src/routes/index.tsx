import { createFileRoute } from '@tanstack/react-router'
import ChecklistApp from '../components/ChecklistApp'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen py-8">
      <ChecklistApp />
    </div>
  )
}
