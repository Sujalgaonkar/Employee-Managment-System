import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData] = useContext(AuthContext)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredEmployees = userData ? userData.filter(emp =>
    emp.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase())
  ) : []

  return (
    <div className='glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden'>
      {/* Header & Filter */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-white/10'>
        <div>
          <h2 className='text-2xl font-bold text-white tracking-tight flex items-center gap-2.5'>
            <span>👥</span> Team Performance Overview
          </h2>
          <p className='text-xs text-gray-400 mt-1'>Track active task distribution and completion rates across team members</p>
        </div>

        <div className='relative w-full sm:w-72'>
          <input
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search team member...'
            className='glass-input w-full py-2.5 px-4 pl-10 rounded-xl text-xs outline-none placeholder:text-gray-500'
          />
          <svg className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Table Header */}
      <div className='hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-white/5 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-400 mb-4 border border-white/5'>
        <div className='col-span-3'>Employee</div>
        <div className='col-span-2 text-center'>New Task</div>
        <div className='col-span-2 text-center'>Active</div>
        <div className='col-span-2 text-center'>Completed</div>
        <div className='col-span-2 text-center'>Failed</div>
        <div className='col-span-1 text-right'>Rate</div>
      </div>

      {/* Rows */}
      <div className='space-y-3.5 max-h-[500px] overflow-y-auto pr-1.5'>
        {filteredEmployees.map((elem, idx) => {
          const totalTasks = elem.tasks ? elem.tasks.length : 0
          const completedCount = elem.taskCounts.completed || 0
          const completionRate = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0

          return (
            <div
              key={idx}
              className='glass-panel-hover p-4.5 rounded-xl border border-white/5 bg-slate-900/40 grid grid-cols-1 md:grid-cols-12 gap-4 items-center'
            >
              {/* Employee Info */}
              <div className='md:col-span-3 flex items-center gap-3.5'>
                <div className='w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-base font-bold text-white shadow-md shadow-indigo-500/20'>
                  {elem.firstName.charAt(0)}
                </div>
                <div>
                  <h3 className='text-sm font-semibold text-white tracking-tight'>{elem.firstName}</h3>
                  <p className='text-[11px] text-gray-400'>{elem.email}</p>
                </div>
              </div>

              {/* Status Badges */}
              <div className='md:col-span-2 flex justify-between md:justify-center items-center'>
                <span className='md:hidden text-xs text-gray-400'>New:</span>
                <span className='inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20'>
                  {elem.taskCounts.newTask}
                </span>
              </div>

              <div className='md:col-span-2 flex justify-between md:justify-center items-center'>
                <span className='md:hidden text-xs text-gray-400'>Active:</span>
                <span className='inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20'>
                  {elem.taskCounts.active}
                </span>
              </div>

              <div className='md:col-span-2 flex justify-between md:justify-center items-center'>
                <span className='md:hidden text-xs text-gray-400'>Completed:</span>
                <span className='inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'>
                  {elem.taskCounts.completed}
                </span>
              </div>

              <div className='md:col-span-2 flex justify-between md:justify-center items-center'>
                <span className='md:hidden text-xs text-gray-400'>Failed:</span>
                <span className='inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20'>
                  {elem.taskCounts.failed}
                </span>
              </div>

              {/* Completion Progress Mini-bar */}
              <div className='md:col-span-1 flex flex-col items-end justify-center'>
                <span className='text-xs font-bold text-gray-300'>{completionRate}%</span>
                <div className='w-full bg-gray-800 h-2 rounded-full overflow-hidden mt-1.5'>
                  <div
                    className='bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500'
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
              </div>

            </div>
          )
        })}

        {filteredEmployees.length === 0 && (
          <div className='text-center py-10 text-gray-500 text-sm'>
            No employees found matching "{searchQuery}"
          </div>
        )}
      </div>

    </div>
  )

}

export default AllTask