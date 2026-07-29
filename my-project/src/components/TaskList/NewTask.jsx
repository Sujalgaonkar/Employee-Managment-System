import React from 'react'

const NewTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 w-[340px] lg:w-[370px] glass-panel glass-panel-hover p-7 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-slate-900/60 to-slate-900/80 shadow-xl flex flex-col justify-between relative overflow-hidden min-h-[270px]'>
      <div className='absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none'></div>
      
      <div>
        <div className='flex justify-between items-center mb-5'>
          <span className='px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30'>
            {data.category || 'Task'}
          </span>
          <span className='text-xs text-gray-400 flex items-center gap-1.5 font-medium'>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {data.taskDate}
          </span>
        </div>

        <h2 className='text-xl font-bold text-white tracking-tight mb-2.5 line-clamp-2'>
          {data.taskTitle}
        </h2>
        <p className='text-xs text-gray-300 line-clamp-3 leading-relaxed mb-6'>
          {data.taskDescription}
        </p>
      </div>

      <div className='pt-4 border-t border-white/10 mt-auto'>
        <button className='w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-600/20 transition-all cursor-pointer flex items-center justify-center gap-1.5'>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          Accept Task
        </button>
      </div>
    </div>
  )
}

export default NewTask
