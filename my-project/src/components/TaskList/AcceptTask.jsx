import React from 'react'

const AcceptTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 w-[340px] lg:w-[370px] glass-panel glass-panel-hover p-7 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-slate-900/60 to-slate-900/80 shadow-xl flex flex-col justify-between relative overflow-hidden min-h-[270px]'>
      <div className='absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none'></div>
      
      <div>
        <div className='flex justify-between items-center mb-5'>
          <span className='px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30'>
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

      <div className='grid grid-cols-2 gap-3 pt-4 border-t border-white/10 mt-auto'>
        <button className='py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition-all cursor-pointer'>
          Complete
        </button>
        <button className='py-2.5 px-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 font-semibold text-xs rounded-xl transition-all cursor-pointer'>
          Mark Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask
