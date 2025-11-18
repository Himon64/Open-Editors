"use client";
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function AboutPage() {
    const router = useRouter();
    const isLoggedIn = true;
    const handleNavigation = () => {
        if(isLoggedIn){
            router.push('/about/address')
        }
        else{
            router.push('/')
        }
    }
  return (
    <div>
        <p className='font-bold text-3xl'>This is My About Page</p>
        {/* <Link href='/about/address'>address page</Link> */}
        <button className='bg-red-300' onClick={handleNavigation} type='button'>Address Pages</button>
    </div>
  )
}
