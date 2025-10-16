import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './Componets/Nav/Nav'
import Index from './Componets/Pages/Index'
import Footer  from './Componets/Footer/Footer'
import About from './Componets/Pages/About'
import Shop from './Componets/Pages/Shop'
import Blog from './Componets/Pages/Blog'
import Carts from './Componets/Pages/Carts'
import Wishlist from './Componets/Pages/Wishlist'
import CheckOut  from './Componets/Pages/CheckOut'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Contact from './Componets/Pages/Contact'

function App() {
  return (
    <>
      {/* <Router> */}
      <Nav />
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/carts" element={<Carts />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
