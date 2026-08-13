import React from 'react'
import './index.css'
import Navbar from './components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home.jsx'
import Footer from './components/Footer.jsx'
import About from './pages/About.jsx'
import Cart from './components/Cart.jsx'
import Detail from './pages/Detail.jsx'
import Collections from './pages/Collections.jsx'
import CollectionItemsDetail from './pages/CollectionItemsDetail.jsx'
import Women from './pages/Categories/Women.jsx'
import WomenProductDetail from './pages/Categories/WomenProductDetail.jsx'
import Men from './pages/Categories/Men.jsx'
import MenProductDetail from './pages/Categories/MenProductDetail.jsx'
import Contact from './pages/Contact.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Blogs from './pages/Blogs.jsx'
import AccesoriesProductDetail from './pages/Categories/AccesoriesProductDetail.jsx'
import Accesories from './pages/Categories/Accesories.jsx'
import Kids from './pages/Categories/Kids.jsx'
import KidsProductDetail from './pages/Categories/KidsProductDetail.jsx'
import Footwear from './pages/Categories/Footwear.jsx'
import FootwearProductsDetail from './pages/Categories/FootwearProductsDetail.jsx'


const App = () => {
  return (
    <div className='bg-warmCream flex flex-col'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/detail/:id' element={<Detail/>} />
        <Route path='/collections' element={<Collections/>}/>
        <Route path='/CollectionItemsDetail/:id' element={<CollectionItemsDetail/>}/>
        <Route path='/women' element={<Women/>}/>
        <Route path='/WomenProductDetail/:id' element={<WomenProductDetail/>}/>
        <Route path='/men' element={<Men/>}/>
        <Route path='/MenProductDetail/:id' element={<MenProductDetail/>}/>
        <Route path='/accessories' element={<Accesories/>}/>
        <Route path='/AccesoriesProductDetail/:id' element={<AccesoriesProductDetail/>}/>
        <Route path='/kids' element={<Kids/>}/>
        <Route path='/KidsProductDetail/:id' element={<KidsProductDetail/>}/>
        <Route path='/footwear' element={<Footwear/>}/>
        <Route path='/FootwearProductDetail/:id' element={<FootwearProductsDetail/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login />} />
        <Route path='/blog' element={<Blogs />} />
      </Routes>
      <Footer />

    </div>
  )
}

export default App
