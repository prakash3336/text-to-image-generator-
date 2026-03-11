import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/Appcontext';
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const BuyCredit = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const handlePlanClick = (plan) => {
    if (user) {
      // Handle purchase logic here
      console.log('Purchasing plan:', plan);
      // navigate to payment or process purchase
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.div 
      className='min-h-[80vh] text-center pt-14 pb-10 px-4'
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Badge - exactly like header with proper animation */}
      <motion.div 
        className='inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500 text-stone-500'
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p>Pricing plans</p>
        <img src={assets.star_icon} alt='star' className='w-4 h-4' />
      </motion.div>

      {/* Heading with proper span animation */}
      <motion.h1 
        className='text-4xl max-w-[300px] sm:text-6xl md:text-6xl sm:max-w-[500px] md:max-w-[650px] mx-auto mt-10 text-center'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 2 }}
      >
        Choose the{' '}
        <motion.span 
          className='text-blue-600 relative inline-block'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 2 }}
        >
          perfect plan
        </motion.span>
      </motion.h1>

      {/* Description with proper animation */}
      <motion.p 
        className='text-center max-w-xl mx-auto mt-6 text-gray-600'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Select the plan that best fits your creative needs. All plans include access to our AI image generator.
      </motion.p>

      {/* Plans Grid */}
      <div className='flex flex-wrap justify-center gap-8 mt-16 max-w-7xl mx-auto'>
        {plans.map((item, index) => (
          <motion.div 
            key={index}
            className='bg-white drop-shadow-sm border border-gray-200 rounded-lg py-10 px-6 w-[300px] text-left hover:shadow-xl transition-all duration-300'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 + 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            {/* Icon with animation */}
            <motion.div
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ duration: 0.2 }}
              className='mb-5'
            >
              <img 
                width={36} 
                src={item.id === 'Basic' ? assets.star_icon : item.id === 'Pro' ? assets.star_group : assets.logo_icon} 
                alt='' 
              />
            </motion.div>
            
            {/* Plan Title */}
            <p className='text-2xl font-semibold text-gray-800 mb-2'>{item.id}</p>
            
            {/* Plan Description */}
            <p className='text-sm text-gray-500 mb-6 leading-relaxed'>{item.desc}</p>
            
            {/* Price */}
            <p className='text-gray-800'>
              <span className='text-4xl font-bold'>₹{item.price}</span>
              <span className='text-sm text-gray-500 ml-1'>/ {item.credits} credits</span>
            </p>

            {/* Purchase Button - exactly like generate button with proper animations */}
            <motion.button
              onClick={() => handlePlanClick(item)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.15 + 1, duration: 0.5 }}
              className='w-full bg-black text-white mt-8 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg'
            >
              {user ? 'Purchase Now' : 'Get Started'}
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Footer Text with proper animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className='mt-16'
      >
        <p className='text-neutral-600'>
          Need a custom plan?{' '}
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className='text-blue-600 cursor-pointer inline-block font-medium'
          >
            Contact us
          </motion.span>
        </p>
      </motion.div>

      {/* Sample Images Section - like header */}
      <motion.div 
        className='flex gap-4 mt-12 justify-center'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        {Array(4).fill('').map((_, index) => (
          <motion.img
            key={index}
            whileHover={{ scale: 1.1, duration: 0.2 }}
            className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-12 w-16 opacity-70 hover:opacity-100'
            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
            alt='sample'
          />
        ))}
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className='mt-4 text-neutral-500 text-sm'
      >
        Trusted by 10,000+ creators
      </motion.p>
    </motion.div>
  )
}

export default BuyCredit