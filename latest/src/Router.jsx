import React from 'react'
import {Routes, Route } from 'react-router-dom'
import Login from './Login.jsx'
import Home from './components/Home.jsx'
import About from './components/about.jsx'
import Rent from './components/Rent.jsx'
import Rentform from './components/Rentform.jsx'
import Buy from './components/Buy.jsx'
import Contact from './components/Contact.jsx'
function Router() {
  return (
    <div>
        <Routes>
            <Route path = '/' element ={<Login />} />
            <Route path = '/home' element ={<Home/>} />
            <Route path = '/about' element={<About/>} />
            <Route path = '/rent' element={<Rent/>} />
            <Route path = '/Rentform' element={<Rentform/>} />
            <Route path = '/buy' element={<Buy/>} />
            <Route path = '/contact' element={<Contact/>} />
        </Routes>
    </div>
  )
}

export default Router;