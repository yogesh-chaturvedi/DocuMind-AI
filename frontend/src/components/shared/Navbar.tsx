import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'

const Navbar = () => {
    return (
        <nav className='border-2 border-b-black shadow-2xl rounded-b-2xl px-10 py-5 flex justify-between items-center sticky top-0'>

            {/* logo */}

            <h1 className='text-2xl font-extrabold'>DocuMind AI</h1>

            <div className='flex justify-between items-center gap-5'>
                <Link href="/" className='font-bold text-xl'>Home</Link>
                <Link href="/features" className='font-bold text-xl'>Features</Link>
                <Link href="/about" className='font-bold text-xl'>About</Link>
                <Link href="/pricing" className='font-bold text-xl'>Pricing</Link>
            </div>

            <div className='flex justify-between items-center'>
                <Button className="text-blue-500 text-xl hover:bg-white bg-white font-bold">Log in</Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg p-3 text-xl">Get Started</Button>
            </div>

        </nav>
    )
}

export default Navbar
