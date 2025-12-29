import React from 'react'
import logo from "../assets/logo.svg"

function Header() {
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
</div>
</header>
  )
}

export default Header