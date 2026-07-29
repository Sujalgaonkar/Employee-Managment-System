import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const categories = ['Design', 'Development', 'Marketing', 'QA', 'DevOps']

  const submitHandler = (e) => {
    e.preventDefault()

    if (!asignTo) {
      alert("Please select an employee to assign the task to.")
      return
    }

    const taskObj = {
      taskTitle,
      taskDescription,
      taskDate: taskDate || new Date().toISOString().split('T')[0],
      category: category || 'General',
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }

    const updatedData = [...userData]

    let found = false
    updatedData.forEach((elem) => {
      if (asignTo.toLowerCase() === elem.firstName.toLowerCase()) {
        elem.tasks.push(taskObj)
        elem.taskCounts.newTask = (elem.taskCounts.newTask || 0) + 1
        found = true
      }
    })

    if (found) {
      setUserData(updatedData)
      localStorage.setItem('employees', JSON.stringify(updatedData))

      setSuccessMessage(`Task assigned to ${asignTo} successfully! ✨`)
      setTimeout(() => setSuccessMessage(''), 4000)

      setTaskTitle('')
      setCategory('')
      setAsignTo('')
      setTaskDate('')
      setTaskDescription('')
    } else {
      alert("Selected employee not found.")
    }
  }

  return (
    <div className='glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden'>
      {/* Glow highlight */}
      <div className='absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none'></div>

      <div className='flex items-center justify-between mb-8 pb-5 border-b border-white/10'>
        <div>
          <h2 className='text-2xl font-bold text-white tracking-tight flex items-center gap-2.5'>
            <span>📝</span> Create New Task
          </h2>
          <p className='text-xs text-gray-400 mt-1'>Assign work to team members and set expectations</p>
        </div>
        {successMessage && (
          <div className='bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-5 py-2.5 rounded-xl font-medium animate-bounce shadow-lg shadow-emerald-500/10'>
            {successMessage}
          </div>
        )}
      </div>

      <form onSubmit={submitHandler} className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch'>
        
        {/* Left Column - Inputs */}
        <div className='lg:col-span-7 space-y-5'>
          <div>
            <label className='block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2'>
              Task Title
            </label>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              required
              className='glass-input w-full py-3 px-4.5 rounded-xl text-sm outline-none placeholder:text-gray-500'
              type="text"
              placeholder='e.g., Revamp User Dashboard UI'
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
            <div>
              <label className='block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2'>
                Due Date
              </label>
              <input
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                required
                className='glass-input w-full py-3 px-4.5 rounded-xl text-sm outline-none'
                type="date"
              />
            </div>

            <div>
              <label className='block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2'>
                Assign To
              </label>
              <select
                value={asignTo}
                onChange={(e) => setAsignTo(e.target.value)}
                required
                className='glass-input w-full py-3 px-4.5 rounded-xl text-sm outline-none text-white bg-slate-900/90 cursor-pointer'
              >
                <option value="" disabled className='text-gray-500'>Select Employee</option>
                {userData && userData.map((emp) => (
                  <option key={emp.id} value={emp.firstName} className='text-white bg-slate-900'>
                    👤 {emp.firstName} ({emp.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className='block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2'>
              Category
            </label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className='glass-input w-full py-3 px-4.5 rounded-xl text-sm outline-none mb-2.5 placeholder:text-gray-500'
              type="text"
              placeholder='Design, Dev, Marketing, etc.'
            />
            {/* Quick Category Chips */}
            <div className='flex flex-wrap items-center gap-2 mt-1.5'>
              <span className='text-xs text-gray-400 font-medium'>Quick pick:</span>
              {categories.map((cat) => (
                <button
                  type='button'
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-xs px-3 py-1 rounded-full border transition-all cursor-pointer ${
                    category === cat 
                      ? 'bg-indigo-500/30 text-indigo-300 border-indigo-500/50 font-medium shadow-md shadow-indigo-500/10' 
                      : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Description & Action */}
        <div className='lg:col-span-5 flex flex-col justify-between space-y-5'>
          <div className='h-full flex flex-col'>
            <label className='block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2'>
              Task Description
            </label>
            <textarea
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              required
              rows="6"
              className='glass-input w-full p-4.5 rounded-xl text-sm outline-none resize-none flex-grow min-h-[160px] placeholder:text-gray-500'
              placeholder='Provide details on requirements, deliverables, and acceptance criteria...'
            ></textarea>
          </div>

          <button
            type='submit'
            className='w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-600/25 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2.5 text-sm'
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Publish Task
          </button>
        </div>

      </form>
    </div>
  )

}

export default CreateTask