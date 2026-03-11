import React from 'react'
import { stepsData } from '../assets/assets.js'
import { motion } from 'framer-motion'

const Steps = () => {
  return (
    <motion.div 
      className='flex flex-col items-center justify-center my-32 px-4'
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h1 
        className='text-3xl sm:text-4xl font-bold text-gray-800 mb-3'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        How it works
      </motion.h1>
      
      <motion.p 
        className='text-gray-500 text-lg mb-12'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        viewport={{ once: true }}
      >
        Transform Words Into Stunning Images
      </motion.p>
      
      <div className='space-y-4 w-full max-w-3xl'>
        {stepsData.map((item, index) => (
          <motion.div 
            key={index}
            className='group flex items-center gap-5 p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 cursor-pointer'
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ x: 10 }}
          >
            <div className='bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors duration-300'>
              <img width={32} src={item.icon} alt='' className='group-hover:scale-110 transition-transform duration-300' />
            </div>
            <div>
              <h2 className='text-xl font-semibold text-gray-800 mb-1'>{item.title}</h2>
              <p className='text-gray-500'>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Steps