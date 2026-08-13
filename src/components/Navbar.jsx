import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-slate-800 h-14 items-center text-lg text-white'>
        <div className='logo font-bold'>
            <span className='text-green-700'>&lt;</span>
            <span>Pass</span>
            <span className='text-green-700'>OP/</span>
            <span className='text-green-700'>&gt;</span>
        </div>
        <ul className='flex gap-4'>
            <li className='hover:font-bold cursor-pointer'>Home</li>
            <li className='hover:font-bold cursor-pointer'>About</li>
            <li className='hover:font-bold cursor-pointer'>Contact</li>
        </ul>
    </nav>
  )
}

export default Navbar
