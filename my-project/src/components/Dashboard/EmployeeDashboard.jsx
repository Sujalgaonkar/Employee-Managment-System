import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
  return (
    <div className='min-h-screen w-full bg-[#0b0f19] text-white relative overflow-x-hidden p-4 sm:p-8 lg:p-10'>
      {/* Background Ambient Glows */}
      <div className='absolute top-10 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none'></div>
      <div className='absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none'></div>

      <div className='max-w-[1550px] mx-auto relative z-10 space-y-8'>
        <Header changeUser={props.changeUser} data={props.data} />
        <TaskListNumbers data={props.data} />
        <TaskList data={props.data} />
      </div>
    </div>
  )
}

export default EmployeeDashboard
