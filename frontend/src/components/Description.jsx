import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const Description = () => {
  return (
    <motion.div 
      className='flex flex-col items-center justify-center my-24 px-4 md:px-8'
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
        Create AI Images
      </motion.h1>
      
      <motion.p 
        className='text-gray-500 text-lg mb-12'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        viewport={{ once: true }}
      >
        Turn your imagination into visuals
      </motion.p>
      
      <div className='flex flex-col md:flex-row items-center gap-8 md:gap-16 max-w-6xl'>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className='relative group'
        >
          <div className='absolute -inset-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300'></div>
          <img 
            src={assets.sample_img_2} 
            alt='AI Generated' 
            className='relative w-80 xl:w-96 rounded-lg shadow-xl group-hover:scale-105 transition-transform duration-300' 
          />
        </motion.div>
        
        <motion.div 
          className='flex-1'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className='text-2xl md:text-3xl font-bold text-gray-800 mb-4'>
            Introducing the AI-Powered Text to Image Generator
          </h2>
          <p className='text-gray-600 mb-4 leading-relaxed'>
            Experience the future of creativity with our AI-powered text-to-image generator. 
            Simply describe what you imagine, and watch AI transform your words into high-quality, 
            visually stunning images within seconds.
          </p>
          <p className='text-gray-600 leading-relaxed'>
            Unlock a new level of visual creation with our intelligent text-to-image engine. 
            Perfect for designers, marketers, students, and creators who want fast, inspiring 
            visuals without any design skills required.
          </p>
          
          <motion.div 
            className='mt-6 flex gap-3'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className='bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium'>AI Powered</span>
            <span className='bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium'>Instant Results</span>
            <span className='bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium'>High Quality</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Description