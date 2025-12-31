import React from 'react'
import logo from "../assets/logo.svg"
import { useState } from 'react';

function Header() {

  const [open, setOpen] = useState(false);
  console.log(open)

  return (
  <header className="bg-[#5A80FC] text-white w-full">
    <div className=" flex items-center justify-between py-4 px-12">
        <img src={logo} alt="logo" />
        <nav className="space-x-6 text-sm hidden md:flex">
        <a href="#" className="hover:underline">Home</a>
        <a href="#" className="hover:underline">Practice Areas</a>
        <a href="#" className="hover:underline">About</a>
        <a href="#" className="hover:underline">Contact</a>
        </nav>

        <div className='block md:hidden' onClick={()=>setOpen(!open)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6"
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
        </div>

    </div>
   

  <div className=' '>
      {open &&(
        <div className='bg-white text-black w-full z-10 abolute top-0  p-[20px] h-[100vh]'>

        <div>
          <h1 className='text-3xl' onClick={()=>setOpen(false)}>X</h1>
        </div>

        <nav className="">
          <li  className="hover:underline leading-10 text-xl list-none">Home</li>
          <li  className="hover:underline leading-10 text-xl list-none">Practice Areas</li>
          <li className="hover:underline leading-10 text-xl list-none">About</li>
          <li  className="hover:underline leading-10 text-xl list-none">Contact</li>
        </nav>
      </div>
      )}
  </div>
</header>
  )
}

export default Header