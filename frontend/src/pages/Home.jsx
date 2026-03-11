import React from 'react'
import Header from '../components/Header'
import Steps from '../components/Steps'
import Description from '../components/Description'
import Testimonials from '../components/Testimonials'
import GenerateBtn from '../components/GenerateBtn'
import ParticlesBackground from "../components/ParticlesBackground";

const Home = () => {
  return (
    <div style={{ position: "relative" }}>

      <ParticlesBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Header />
        <Steps />
        <Description />
        <Testimonials />
        <GenerateBtn />
      </div>

    </div>
  )
}

export default Home