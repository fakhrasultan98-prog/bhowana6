import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <Link href="/" className='text-green-500 p-6'>Home</Link>
      <Link href="/menu" className='text-yellow-800 p-6'>Menu</Link>
      <Link href="/services" className='text-pink-500'>Services</Link>
    </div>
  )
}

export default Navbar
