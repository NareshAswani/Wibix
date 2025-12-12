import React from 'react'
import Sidebar from './Sidebar'; // adjust path as per your folder structure
function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar Component */}
      <Sidebar />
        <h1>Hello From wibix Dashboard</h1>
    </div>
  )
}

export default Dashboard