import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  return (
    <header className='flex justify-between'>
        <h1>Wzzzzz</h1>
        <nav>
            <NavLink to='/'>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/users">Users</NavLink>
        </nav>
    </header>
  )
}

export default Header