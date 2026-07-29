import React, { useState } from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const tasks = data?.tasks || []

  const filteredTasks = tasks.filter((task) => {
    // Filter by type
    if (activeFilter === 'new' && !task.newTask) return false
    if (activeFilter === 'active' && !task.active) return false
    if (activeFilter === 'completed' && !task.completed) return false
    if (activeFilter === 'failed' && !task.failed) return false

    // Filter by search term
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase()
      const titleMatch = task.taskTitle.toLowerCase().includes(term)
      const descMatch = task.taskDescription.toLowerCase().includes(term)
      const categoryMatch = task.category.toLowerCase().includes(term)
      return titleMatch || descMatch || categoryMatch
    }

    return true
  })

  const filterTabs = [
    { id: 'all', label: 'All Tasks', count: tasks.length },
    { id: 'new', label: 'New', count: tasks.filter(t => t.newTask).length },
    { id: 'active', label: 'Active', count: tasks.filter(t => t.active).length },
    { id: 'completed', label: 'Completed', count: tasks.filter(t => t.completed).length },
    { id: 'failed', label: 'Failed', count: tasks.filter(t => t.failed).length },
  ]

  return (
    <div className='mt-10'>
      {/* Controls: Filter Tabs & Search */}
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10'>
        <div className='flex items-center gap-2 overflow-x-auto pb-2 md:pb-0'>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                activeFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeFilter === tab.id ? 'bg-white/20 text-white' : 'bg-white/10 text-gray-400'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className='relative w-full md:w-64'>
          <input
            type='text'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Search task title or category...'
            className='glass-input w-full py-2 px-3.5 pl-9 rounded-xl text-xs outline-none placeholder:text-gray-500'
          />
          <svg className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Task Cards Horizontal Container */}
      <div
        id='tasklist'
        className='overflow-x-auto flex items-stretch justify-start gap-6 flex-nowrap w-full py-3 pb-6 scroll-smooth min-h-[300px]'
      >
        {filteredTasks.map((elem, idx) => {
          if (elem.active) {
            return <AcceptTask key={idx} data={elem} />
          }
          if (elem.newTask) {
            return <NewTask key={idx} data={elem} />
          }
          if (elem.completed) {
            return <CompleteTask key={idx} data={elem} />
          }
          if (elem.failed) {
            return <FailedTask key={idx} data={elem} />
          }
          return null
        })}

        {filteredTasks.length === 0 && (
          <div className='w-full glass-panel rounded-2xl p-12 text-center flex flex-col items-center justify-center border border-dashed border-white/10'>
            <div className='w-12 h-12 rounded-2xl bg-gray-800/80 flex items-center justify-center text-2xl mb-3 text-gray-400'>
              🔍
            </div>
            <h3 className='text-base font-semibold text-white mb-1'>No Tasks Found</h3>
            <p className='text-xs text-gray-400'>There are no tasks matching your selected filter or search terms.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskList