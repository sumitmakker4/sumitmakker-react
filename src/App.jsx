import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import 'primeicons/primeicons.css'
import DefaultLayout from './components/layouts/DefaultLayout'
import Home from './pages/home'
import Contact from './pages/contact'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path='contact' element={<Contact />} />
          {/* Old pages now live as sections on the home page */}
          <Route path='projects' element={<Navigate to='/#work' replace />} />
          <Route path='about' element={<Navigate to='/#about' replace />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
