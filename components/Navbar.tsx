import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const Navbar = () => {
  return (
    <nav className='flex flex-row justify-between mx-auto container sm:px-10 px-5 py-4'>
        <Link 
        className='flex flex-row gap-2'
        href="/">
        <Image src="/icons/logo.png" alt='logo' width={24} height={25}/>
         <p className='font-semibold text-xl'>DevEvent</p>
        </Link>
        <ul className='flex justify-between items-center gap-2 font-semibold text-lg md:gap-3'>
          <Link href="/">Home</Link>
          <Link href="/">Events</Link>
          <Link href="/">Create Event</Link>
         
        </ul>
       </nav>
  )
}

export default Navbar