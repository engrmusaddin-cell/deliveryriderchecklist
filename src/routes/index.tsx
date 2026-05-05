import { createFileRoute, Link } from '@tanstack/react-router'
import ChecklistApp from '../components/ChecklistApp'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-xl mx-auto px-4 mb-4 flex justify-end">
        <Link to="/dashboard" className="text-blue-600 hover:underline">
          View KPI Dashboard &rarr;
        </Link>
      </div>
      <ChecklistApp />
    </div>
  )
}
