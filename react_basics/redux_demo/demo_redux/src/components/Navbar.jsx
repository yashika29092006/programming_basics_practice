import React from 'react'
import {Link} from "react-router-dom"

function Navbar() {
  return (
      <nav className='flex flex-row justify-between items-center'>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
    </nav>
  )
}

export default Navbar