import { useState, useEffect, useContext } from 'react'
import React from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/Appcontext'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const [state, setState] = React.useState('Login')
  const { setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      if (state === 'Login') {
        // login logic
        const { data } = await axios.post(backendUrl + '/api/users/login', {
          email, password
        })

        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
          toast.success('Login successful!')
        } else {
          toast.error(data.message)
        }
      } else {
        // signup logic
        const { data } = await axios.post(backendUrl + '/api/users/register', {
          name, email, password
        })

        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
          toast.success('Account created successfully!')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-50 backdrop-blur-md bg-black/40 flex justify-center items-center p-4'>
      <AnimatePresence>
        <motion.form 
          onSubmit={onSubmitHandler}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 25 }}
          className='relative bg-white p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100'
        >
          {/* Decorative top bar */}
          <div className='absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-2xl'></div>
          
          {/* Header */}
          <div className='text-center mb-8'>
            <motion.h1 
              className='text-3xl font-bold text-gray-800 mb-2'
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              {state === 'Login' ? 'Welcome Back' : 'Create Account'}
            </motion.h1>
            <motion.p 
              className='text-gray-500 text-sm'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {state === 'Login' 
                ? 'Please sign in to continue your creative journey' 
                : 'Join us and start creating amazing images'}
            </motion.p>
          </div>

          {/* Form Fields */}
          <div className='space-y-4'>
            {state !== 'Login' && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className='group'
              >
                <label className='text-sm font-medium text-gray-700 mb-1 block'>Full Name</label>
                <div className='relative'>
                  <img 
                    src={assets.user_icon} 
                    alt='' 
                    className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 group-focus-within:opacity-100 transition-opacity' 
                  />
                  <input 
                    onChange={(e) => setName(e.target.value)} 
                    type='text' 
                    className='w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-300 text-gray-700 placeholder-gray-400' 
                    placeholder='John Doe' 
                    required
                  />
                </div>
              </motion.div>
            )}

            <motion.div 
              initial={{ opacity: 0, x: state === 'Login' ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: state === 'Login' ? 0.1 : 0.3, duration: 0.4 }}
              className='group'
            >
              <label className='text-sm font-medium text-gray-700 mb-1 block'>Email Address</label>
              <div className='relative'>
                <img 
                  src={assets.email_icon} 
                  alt='' 
                  className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 group-focus-within:opacity-100 transition-opacity' 
                />
                <input 
                  onChange={(e) => setEmail(e.target.value)} 
                  type='email' 
                  className='w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-300 text-gray-700 placeholder-gray-400' 
                  placeholder='your@email.com' 
                  required
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: state === 'Login' ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: state === 'Login' ? 0.2 : 0.4, duration: 0.4 }}
              className='group'
            >
              <label className='text-sm font-medium text-gray-700 mb-1 block'>Password</label>
              <div className='relative'>
                <img 
                  src={assets.lock_icon} 
                  alt='' 
                  className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50 group-focus-within:opacity-100 transition-opacity' 
                />
                <input 
                  onChange={(e) => setPassword(e.target.value)} 
                  type='password' 
                  className='w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all duration-300 text-gray-700 placeholder-gray-400' 
                  placeholder='••••••••' 
                  required
                />
              </div>
            </motion.div>

            {state === 'Login' && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className='text-sm text-blue-600 hover:text-blue-700 cursor-pointer text-right mt-2 font-medium transition-colors'
              >
                Forgot password?
              </motion.p>
            )}
          </div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className='mt-8'
          >
            <button 
              type='submit'
              disabled={isLoading}
              className='group relative w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed'
            >
              <span className='relative z-10'>
                {isLoading 
                  ? 'Please wait...' 
                  : state === 'Login' 
                    ? 'Sign In' 
                    : 'Create Account'
                }
              </span>
              <motion.div 
                className='absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800'
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>
          </motion.div>

          {/* Toggle between Login/Signup */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className='mt-6 text-center'
          >
            {state === 'Login' ? (
              <p className='text-gray-600'>
                Don't have an account?{' '}
                <button 
                  type='button'
                  onClick={() => setState('Sign up')}
                  className='text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all'
                >
                  Sign Up
                </button>
              </p>
            ) : (
              <p className='text-gray-600'>
                Already have an account?{' '}
                <button 
                  type='button'
                  onClick={() => setState('Login')}
                  className='text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all'
                >
                  Login
                </button>
              </p>
            )}
          </motion.div>

          {/* Close Button */}
          <motion.button
            type='button'
            onClick={() => setShowLogin(false)}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className='absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300 group'
          >
            <img 
              src={assets.cross_icon} 
              alt='close' 
              className='w-4 h-4 opacity-50 group-hover:opacity-70 transition-opacity' 
            />
          </motion.button>

          {/* Decorative elements */}
          <div className='absolute -z-10 -top-6 -right-6 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-50'></div>
          <div className='absolute -z-10 -bottom-6 -left-6 w-24 h-24 bg-purple-100 rounded-full blur-2xl opacity-50'></div>
        </motion.form>
      </AnimatePresence>
    </div>
  )
}

export default Login