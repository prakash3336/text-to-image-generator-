import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'
import { useContext } from 'react'
import { AppContext } from '../context/Appcontext.jsx'

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_2)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')
  const { generateImage } = useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setLoading(true)

    if (input) {
      const image = await generateImage(input)
      if (image) {
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false)
  }

  return (
    <motion.div 
      className='flex flex-col min-h-[90vh] justify-center items-center px-4 py-10'
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Badge - like homepage */}
      <motion.div 
        className='inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500 text-stone-500 mb-8'
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p>AI Image Generator</p>
        <img src={assets.star_icon} alt='star' className='w-4 h-4' />
      </motion.div>

      {/* Image Display Section */}
      <motion.div 
        className='relative mb-8'
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {/* Image Container with proper styling */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300'></div>
          <div className='relative'>
            <img 
              src={image} 
              alt='Generated' 
              className='max-w-sm md:max-w-md rounded-lg shadow-2xl border-2 border-white'
            />
            
            {/* Loading Progress Bar */}
            <motion.div 
              className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-b-lg transition-all duration-300 ${
                loading ? 'opacity-100' : 'opacity-0'
              }`}
              initial={{ width: '0%' }}
              animate={{ width: loading ? '100%' : '0%' }}
              transition={{ duration: 10, ease: 'linear' }}
            />
          </div>
        </div>

        {/* Loading Text with animation */}
        {loading && (
          <motion.div 
            className='absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className='w-2 h-2 bg-blue-600 rounded-full animate-bounce' style={{ animationDelay: '0s' }}></div>
            <div className='w-2 h-2 bg-blue-600 rounded-full animate-bounce' style={{ animationDelay: '0.2s' }}></div>
            <div className='w-2 h-2 bg-blue-600 rounded-full animate-bounce' style={{ animationDelay: '0.4s' }}></div>
            <span className='text-gray-600 text-sm ml-2'>Creating your masterpiece...</span>
          </motion.div>
        )}
      </motion.div>

      {/* Input Section - when no image generated */}
      {!isImageLoaded && (
        <motion.div 
          className='w-full max-w-2xl mt-8'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className='relative group'>
            <div className='absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300'></div>
            <div className='relative flex w-full bg-white border border-gray-200 rounded-full shadow-lg'>
              <input 
                onChange={e => setInput(e.target.value)}  
                value={input} 
                type='text' 
                placeholder='Describe what you want to generate...' 
                className='flex-1 bg-transparent outline-none px-8 py-4 text-gray-700 placeholder-gray-400 rounded-l-full'
                disabled={loading}
              />
              <motion.button 
                type='submit' 
                onClick={onSubmitHandler}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={loading || !input}
                className='bg-black text-white px-10 sm:px-16 py-4 rounded-full font-medium hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black shadow-md hover:shadow-lg'
              >
                {loading ? 'Generating...' : 'Generate'}
              </motion.button>
            </div>
          </div>

          {/* Example prompts */}
          <motion.div 
            className='flex flex-wrap gap-2 mt-4 justify-center'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <span className='text-xs text-gray-500 mr-2'>Try:</span>
            {['Sunset landscape', 'Futuristic city', 'Portrait art'].map((prompt, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                onClick={() => setInput(prompt)}
                className='text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full cursor-pointer text-gray-600 transition-all duration-300'
              >
                {prompt}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      )}

      {/* Action Buttons - when image is generated */}
      {isImageLoaded && (
        <motion.div 
          className='flex gap-4 flex-wrap justify-center mt-10'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.button
            onClick={() => {
              setIsImageLoaded(false)
              setInput('')
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='group relative px-8 py-3 rounded-full overflow-hidden'
          >
            <span className='relative z-10 text-gray-700 font-medium'>Generate Another</span>
            <motion.div 
              className='absolute inset-0 bg-gray-100'
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.a
            href={image}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='group relative px-10 py-3 rounded-full overflow-hidden bg-black text-white font-medium shadow-md hover:shadow-lg transition-all duration-300'
          >
            <span className='relative z-10 flex items-center gap-2'>
              Download
              <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' />
              </svg>
            </span>
            <motion.div 
              className='absolute inset-0 bg-gray-800'
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        </motion.div>
      )}

      {/* Sample Images Section - like homepage */}
      <motion.div 
        className='flex gap-4 mt-16'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        {Array(6).fill('').map((_, index) => (
          <motion.img
            key={index}
            whileHover={{ scale: 1.1, duration: 0.2 }}
            className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10 w-14 opacity-50 hover:opacity-100 border-2 border-transparent hover:border-blue-400'
            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
            alt='sample'
            onClick={() => {
              setImage(index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1)
              setIsImageLoaded(true)
            }}
          />
        ))}
      </motion.div>

      {/* Footer Text */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className='mt-4 text-neutral-500 text-sm'
      >
        Click on sample images to preview
      </motion.p>
    </motion.div>
  )
}

export default Result