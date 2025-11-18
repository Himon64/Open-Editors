'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function NavBar() {
  const pathname = usePathname();
  console.log(pathname)
  if(!pathname.includes('dashboard')){
    return (
    <div>
      <nav>
        <ul className="flex justify-around">
          <Link href='/'>Home</Link>
          <Link href='/services'>Services</Link>
          <Link href='/about'>About</Link>
        </ul>
      </nav>
    </div>
  )
  }
  else{
   return <></>
  }
  
}
