import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <motion.div 
      className='flex flex-col items-center justify-center my-20 px-4'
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
        Customer Reviews
      </motion.h1>
      
      <motion.p 
        className='text-gray-500 text-lg mb-12'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        viewport={{ once: true }}
      >
        What Our Users Are Saying
      </motion.p>
      
      <div className='flex flex-wrap justify-center gap-6 max-w-7xl'>
        {testimonialsData.map((testimonial, index) => (
          <motion.div 
            key={index}
            className='bg-white rounded-xl shadow-md border border-gray-100 p-8 w-80 hover:shadow-xl transition-all duration-300 group'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <div className='flex flex-col items-center'>
              <div className='relative'>
                <div className='absolute -inset-1 bg-blue-100 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition duration-300'></div>
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className='relative w-16 h-16 rounded-full object-cover border-2 border-blue-200 group-hover:border-blue-400 transition-all duration-300' 
                />
              </div>
              
              <h2 className='text-xl font-semibold text-gray-800 mt-4'>{testimonial.name}</h2>
              <p className='text-blue-600 text-sm font-medium mb-3'>{testimonial.role}</p>
              
              <div className='flex gap-1 mb-4'>
                {Array(testimonial.stars).fill().map((_, i) => (
                  <motion.img 
                    key={i}
                    src={assets.rating_star} 
                    alt='star'
                    className='w-5 h-5'
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + i * 0.05 + 0.6 }}
                    viewport={{ once: true }}
                  />
                ))}
              </div>
              
              <p className='text-center text-gray-600 text-sm leading-relaxed'>
                "{testimonial.text}"
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials