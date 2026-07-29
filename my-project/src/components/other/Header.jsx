import React from 'react'

const Header = (props) => {
  const name = props.data ? props.data.firstName : 'Admin'
  const isEmployee = Boolean(props.data)

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
  }

  return (
    <div className='glass-panel p-5 rounded-2xl mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 shadow-xl'>
      <div className='flex items-center gap-4'>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white shadow-lg ${isEmployee ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-emerald-500/20' : 'bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-indigo-500/20'}`}>
          {name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className='flex items-center gap-2'>
            <span className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
              {getGreeting()}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${isEmployee ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
              {isEmployee ? 'Employee' : 'Administrator'}
            </span>
          </div>
          <h1 className='text-2xl font-bold text-white tracking-tight flex items-center gap-2'>
            {name} <span className='animate-pulse'>👋</span>
          </h1>
        </div>
      </div>

      <button
        onClick={logOutUser}
        className='self-start sm:self-auto flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-red-500/20 active:scale-95 transition-all duration-200 cursor-pointer'
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Log Out
      </button>
    </div>
  )
}

export default Header