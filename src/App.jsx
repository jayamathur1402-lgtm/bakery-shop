
import { Route, Routes } from 'react-router-dom'

import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Cakes from './pages/Cakes'
import Pastries from './pages/Pastries'
import Breads from './pages/Breads'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'

function App(){
  return (
  <>
  <ScrollToTop />
  <Navbar />

  <main className='pt-20 min-h-screen'>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='products' element={<Products />} />
      <Route path="/cakes" element={<Cakes />} />
      <Route path='/pastries' element={<Pastries />} />
      <Route path='/breads' element={<Breads />} />
       <Route path='/contact' element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </main>
  <Footer />
  </>
  )
}

export default App