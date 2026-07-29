import React from 'react'

const TaskListNumbers = ({ data }) => {
  const stats = [
    {
      title: 'New Tasks',
      count: data.taskCounts.newTask,
      bgGradient: 'from-blue-600/20 via-indigo-600/10 to-transparent',
      borderColor: 'border-blue-500/30',
      badgeBg: 'bg-blue-500/20 text-blue-400',
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Completed',
      count: data.taskCounts.completed,
      bgGradient: 'from-emerald-600/20 via-teal-600/10 to-transparent',
      borderColor: 'border-emerald-500/30',
      badgeBg: 'bg-emerald-500/20 text-emerald-400',
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Accepted & Active',
      count: data.taskCounts.active,
      bgGradient: 'from-amber-600/20 via-yellow-600/10 to-transparent',
      borderColor: 'border-amber-500/30',
      badgeBg: 'bg-amber-500/20 text-amber-400',
      icon: (
        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Failed Tasks',
      count: data.taskCounts.failed,
      bgGradient: 'from-rose-600/20 via-red-600/10 to-transparent',
      borderColor: 'border-rose-500/30',
      badgeBg: 'bg-rose-500/20 text-rose-400',
      icon: (
        <svg className="w-6 h-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ]

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-6'>
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={`glass-panel glass-panel-hover p-7 rounded-2xl border ${stat.borderColor} bg-gradient-to-br ${stat.bgGradient} relative overflow-hidden group shadow-lg flex flex-col justify-between`}
        >
          <div className='flex items-center justify-between mb-4'>
            <div className={`p-3.5 rounded-xl ${stat.badgeBg} group-hover:scale-110 transition-transform duration-300`}>
              {stat.icon}
            </div>
            <span className='text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5'>
              Metric
            </span>
          </div>

          <div>
            <h2 className='text-4xl lg:text-5xl font-extrabold text-white tracking-tight'>
              {stat.count}
            </h2>
            <h3 className='text-sm font-semibold text-gray-300 mt-1.5'>
              {stat.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  )
}


export default TaskListNumbers