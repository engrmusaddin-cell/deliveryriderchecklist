import { createFileRoute, Link } from '@tanstack/react-router'
import { getDailyKpis, addDailyKpi } from '../server/kpi.functions'
import { useServerFn } from '@tanstack/react-start'
import { useState } from 'react'

export const Route = createFileRoute('/dashboard')({
  loader: async () => {
    const kpis = await getDailyKpis();
    return { kpis };
  },
  component: Dashboard,
})

function Dashboard() {
  const { kpis: initialKpis } = Route.useLoaderData()
  const [kpis, setKpis] = useState(initialKpis)
  const addKpiFn = useServerFn(addDailyKpi)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    const data = {
      date: formData.get('date') as string,
      branch: formData.get('branch') as string,
      arrival: parseInt(formData.get('arrival') as string) || 0,
      rts: parseInt(formData.get('rts') as string) || 0,
      delivery: parseInt(formData.get('delivery') as string) || 0,
      pod: parseInt(formData.get('pod') as string) || 0,
      reverse: parseInt(formData.get('reverse') as string) || 0,
      onTimePickup: parseInt(formData.get('onTimePickup') as string) || 0,
      cod: parseFloat(formData.get('cod') as string) || 0,
      online: parseFloat(formData.get('online') as string) || 0,
    }

    try {
      const newKpi = await addKpiFn({ data })
      setKpis([newKpi, ...kpis])
      e.currentTarget.reset()
    } catch (err) {
      console.error(err)
      alert("Failed to add KPI")
    } finally {
      setLoading(false)
    }
  }

  const formatRate = (rate: number) => {
    if (isNaN(rate) || !isFinite(rate)) return "0.00%"
    return (rate * 100).toFixed(2) + "%"
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Branch KPI Dashboard</h1>
          <Link to="/" className="text-blue-600 hover:underline">
            &larr; Back to Checklist
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Add Daily KPI</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" name="date" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Branch</label>
              <input type="text" name="branch" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Arrival</label>
              <input type="number" name="arrival" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">RTS</label>
              <input type="number" name="rts" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Delivery</label>
              <input type="number" name="delivery" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">POD</label>
              <input type="number" name="pod" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Reverse</label>
              <input type="number" name="reverse" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">On-Time Pickup</label>
              <input type="number" name="onTimePickup" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">COD (Amount)</label>
              <input type="number" step="0.01" name="cod" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Online (Amount)</label>
              <input type="number" step="0.01" name="online" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div className="col-span-2 md:col-span-5 flex justify-end mt-2">
              <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
                {loading ? 'Adding...' : 'Add KPI Record'}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
          <h2 className="text-xl font-semibold mb-4">Daily Records & Metrics</h2>
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-3 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Branch</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Delivery</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">RTS</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">POD</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Reverse</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">OTP</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">COD</th>
                <th className="px-3 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Online</th>
                <th className="px-3 py-3 text-right font-bold text-gray-700 bg-gray-100 uppercase tracking-wider">RTS Rate</th>
                <th className="px-3 py-3 text-right font-bold text-gray-700 bg-gray-100 uppercase tracking-wider">POD Rate</th>
                <th className="px-3 py-3 text-right font-bold text-gray-700 bg-gray-100 uppercase tracking-wider">Pickup Rate</th>
                <th className="px-3 py-3 text-right font-bold text-gray-700 bg-gray-100 uppercase tracking-wider">Online Pay Rate</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {kpis.length === 0 ? (
                <tr>
                  <td colSpan={14} className="px-3 py-4 text-center text-gray-500">No records found.</td>
                </tr>
              ) : kpis.map((kpi, idx) => {
                const rtsRate = kpi.delivery > 0 ? (kpi.rts / kpi.delivery) : 0;
                const podRate = kpi.delivery > 0 ? (kpi.pod / kpi.delivery) : 0;
                const pickupRate = kpi.reverse > 0 ? (kpi.onTimePickup / kpi.reverse) : 0;
                const totalPayment = kpi.cod + kpi.online;
                const onlinePayRate = totalPayment > 0 ? (kpi.online / totalPayment) : 0;

                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-3 py-4 whitespace-nowrap text-gray-900">{kpi.date}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-gray-900">{kpi.branch}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.arrival}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.delivery}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.rts}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.pod}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.reverse}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.onTimePickup}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.cod.toLocaleString()}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right">{kpi.online.toLocaleString()}</td>
                    
                    <td className="px-3 py-4 whitespace-nowrap text-right font-medium bg-red-50 text-red-700">{formatRate(rtsRate)}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right font-medium bg-green-50 text-green-700">{formatRate(podRate)}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right font-medium bg-blue-50 text-blue-700">{formatRate(pickupRate)}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-right font-medium bg-purple-50 text-purple-700">{formatRate(onlinePayRate)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
