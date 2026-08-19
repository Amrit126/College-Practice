import React from 'react'
import {Routes, Route} from 'react-router'
import Home from './pages/Home.jsx'
import Aboutus from './pages/Aboutus.jsx'
import Layout from './layouts/Layout.jsx'
import Users from './pages/Users.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='/about' element={<Aboutus />} />
      <Route path='/users' element={<Users />} />
      </Route>
    </Routes>
  )
}

export default App