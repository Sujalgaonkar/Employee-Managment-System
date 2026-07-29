import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }

  const fillAdminCredentials = () => {
    setEmail("admin@example.com")
    setPassword("123")
  }

  const fillEmployeeCredentials = () => {
    setEmail("e@e.com")
    setPassword("123")
  }

  return (
    <div className='relative min-h-screen w-full flex items-center justify-center bg-[#0b0f19] overflow-hidden px-4 m-6'>
      {/* Background Glowing Orbs */}
      <div className='absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none'></div>
      <div className='absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none'></div>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none'></div>

      <div className='relative z-10 w-full max-w-md'>
        <div className='glass-panel p-8 sm:p-10 rounded-2xl shadow-2xl border border-white/10 relative overflow-hidden backdrop-blur-xl'>
          
          {/* Top Decorative Header */}
          <div className='text-center mb-8'>
            <div className='inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-emerald-400 mb-4 shadow-lg shadow-indigo-500/20'>
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className='text-3xl font-extrabold tracking-tight text-white mb-2'>
              Welcome Back
            </h1>
            <p className='text-sm text-gray-400'>
              Sign in to manage your tasks & workspace
            </p>
          </div>

          {/* Quick Demo Credentials Helpers */}
          <div className='mb-6 bg-slate-900/60 p-3 rounded-xl border border-white/5'>
            <p className='text-xs font-semibold text-gray-400 text-center mb-2 uppercase tracking-wider'>Login Using Demo :</p>
            <div className='grid grid-cols-2 gap-2'>
              <button
                type='button'
                onClick={fillAdminCredentials}
                className='text-xs py-2 px-3 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 font-medium transition-all flex items-center justify-center gap-1.5'
              >
                <span>👤</span> Admin Portal
              </button>
              <button
                type='button'
                onClick={fillEmployeeCredentials}
                className='text-xs py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-medium transition-all flex items-center justify-center gap-1.5'
              >
                <span>👤</span> Employee
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => submitHandler(e)}
            className='flex flex-col gap-4'
          >
            <div>
              <label className='block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wider'>
                Email Address
              </label>
              <div className='relative'>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className='glass-input w-full py-3 px-4 rounded-xl text-sm outline-none placeholder:text-gray-500'
                  type="email"
                  placeholder='admin@example.com or e@e.com'
                />
              </div>
            </div>

            <div>
              <label className='block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wider'>
                Password
              </label>
              <div className='relative'>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className='glass-input w-full py-3 px-4 rounded-xl text-sm outline-none placeholder:text-gray-500'
                  type="password"
                  placeholder='••••••••'
                />
              </div>
            </div>

            <button
              type='submit'
              className='mt-4 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 hover:from-indigo-500 hover:via-purple-500 hover:to-emerald-500 active:scale-[0.99] shadow-lg shadow-indigo-600/30 transition-all duration-200 cursor-pointer'
            >
              Sign In
            </button>
          </form>

          <p className='text-xs text-center text-gray-500 mt-6'>
            Employee Management System 
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login
