import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar  from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />


    <Routes>
      <Route path='/' element={<Home />}>Home</Route>
      <Route path='/register' element={<Register />}>Register</Route>
      <Route path='/login' element={<Login />}>Login</Route>
    </Routes>

    </>
  )
}

export default App
