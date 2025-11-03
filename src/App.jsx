import { Contact } from 'lucide-react'
import About from './components/About'
import Blog from './components/Blog'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import ContactUs from './components/Contact Us'
import Footer from './components/Footer'
function App() {
  return (
    <>
      <Header />
      <Hero/>
      <About/>
      <Services/>
      <Blog/>
      <Testimonials/>
      
      <ContactUs/>
      <Footer/>      
    </>
  )
}

export default App