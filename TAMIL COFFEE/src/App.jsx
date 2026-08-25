import React from 'react'
import Header from './Components/Header/header'
import Navbar from './Components/Navbar/Navbar'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'
import Section3 from './Components/Section3/Section3'
import Section4 from './Components/Section4/Section4'
import Section5 from './Components/Section5/Section5'
import HeroCarousel from './Components/HeroCarousel/HeroCarousel'
import Section6 from './Components/Section6/Section6'
import Section7 from './Components/Section7/Section7'
import Section8 from './Components/Section8/Section8'
import Section9 from './Components/Section9/Section9'
import { CartProvider } from './Context/CartContext' 
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <CartProvider>
      <>
        <Header />
        <Navbar />
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <HeroCarousel/>
        <Section6/>
        <Section7/>
        <Section8/>
        <Section9/>
        
        <ToastContainer 
  hideProgressBar={true} 
  position="bottom-right" 
  autoClose={3000} 
/>
      </>
    </CartProvider>
  )
}
export default App