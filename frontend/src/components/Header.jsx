import React, { useContext } from 'react'
import { assets } from '../assets/assets.js'
import { motion } from 'framer-motion'
import { AppContext } from '../context/Appcontext.jsx'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const { user, setShowLogin } = useContext(AppContext)
  const navigate = useNavigate()
  
  const onClickHandler = () => {
    if (user) {
      navigate('/result')
    } else {
      setShowLogin(true)
    }
  }

  return (
    <motion.div 
      className='flex flex-col justify-center items-center text-center my-20 px-4'
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Badge */}
      <motion.div 
        className='inline-flex items-center gap-2 bg-blue-50 px-6 py-2 rounded-full border border-blue-100'
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <span className='text-blue-600 font-medium text-sm'>Best text to image generator</span>
        <img src={assets.star_icon} alt='star' className='w-4 h-4' />
      </motion.div>

      {/* Main Heading */}
      <motion.h1 
        className='text-4xl sm:text-5xl md:text-6xl font-bold max-w-4xl mx-auto mt-8 leading-tight'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
      >
        Turn text to{' '}
        <span className='text-blue-600 relative inline-block'>
          image
          <motion.span 
            className='absolute bottom-0 left-0 w-full h-1 bg-blue-200 rounded-full'
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            transition={{ delay: 0.8, duration: 0.6 }}
            viewport={{ once: true }}
          />
        </span>{' '}
        in seconds
      </motion.h1>

      {/* Description */}
      <motion.p 
        className='text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-relaxed'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        viewport={{ once: true }}
      >
        Turn imagination into imagery. Our AI instantly converts text prompts into stunning, 
        studio-quality visuals for design, art, and creativity.
      </motion.p>

      {/* CTA Button */}
      <motion.button 
        onClick={onClickHandler}
        className='group relative inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium mt-8 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300'
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className='relative z-10'>Generate Images</span>
        <img className='h-5 w-5 relative z-10' src={assets.star_group} alt='' />
        <motion.div 
          className='absolute inset-0 bg-blue-700'
          initial={{ x: '100%' }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>

      {/* Sample Images */}
      <motion.div 
        className='flex gap-3 mt-12 flex-wrap justify-center'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        viewport={{ once: true }}
      >
        {Array(6).fill('').map((_, index) => (
          <motion.img
            key={index}
            whileHover={{ scale: 1.1, y: -5 }}
            transition={{ duration: 0.2 }}
            className='rounded-lg shadow-md cursor-pointer w-16 sm:w-20 border-2 border-transparent hover:border-blue-400 transition-all duration-300'
            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
            alt='sample'
          />
        ))}
      </motion.div>

      {/* Footer Text */}
      <motion.p 
        className='mt-4 text-gray-500 text-sm'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        viewport={{ once: true }}
      >
        Generated images from imagify
      </motion.p>
    </motion.div>
  )
}

export default Header