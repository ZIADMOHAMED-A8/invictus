import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeroSection from '../Components/HeroSection'
import Navbar from '../Components/Navbar'
import SignIn from '../Components/AuthSection'

function App() {
  return (
    <>
    <Navbar></Navbar>
  <HeroSection></HeroSection>
  <SignIn></SignIn>
    
    </>
  )
}

export default App
