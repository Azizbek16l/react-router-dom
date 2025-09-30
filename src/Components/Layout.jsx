import React from 'react'
import { Link,Outlet } from 'react-router-dom'
function Layout() {
  return (
     <>
        <header>
        <nav>
            <Link to="/home">Home</Link>
            <Link to="/feature">feature</Link>
            <Link to="/products">products</Link>
            <Link to="/openclub">openclub</Link>
            <Link to="/contact">Contact</Link>

        </nav>
        </header>
        <main>
        <Outlet/>
        </main>
        
        <footer>

        </footer>
     </>
  )
}

export default Layout