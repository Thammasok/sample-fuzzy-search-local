import { DataTable } from './data-table'

export default function Home() {
  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      <h1 className='text-3xl font-bold mb-8'>Book Lists</h1>
      <DataTable />
    </div>
  )
}
