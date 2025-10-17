import React, { useState } from 'react'
import { Menu, X } from 'lucide-react' 

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-red-900 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-xl font-bold text-red-700">KU</div>
          <span className="font-semibold text-xl text-white">KuEats</span>
        </div>

  
        <nav className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-white hover:text-yellow-300 font-bold">Rider App</a>
          <a href="#howitworks" className="text-white hover:text-yellow-300 font-bold">Canteen App</a>
          <a href="#download" className="text-white hover:text-yellow-300 font-bold">User App</a>
          <button className="ml-2 px-4 py-2 rounded-full bg-yellow-400 text-black font-bold text-sm hover:bg-yellow-300 transition">
            Get App
          </button>
        </nav>

       
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      
      {menuOpen && (
        <div className="md:hidden bg-red-900 border-t border-gray-600 px-4 py-4 space-y-3 text-center transition-all duration-300">
          <a
            href="#features"
            className="block text-white font-semibold hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            Rider App
          </a>
          <a
            href="#howitworks"
            className="block text-white font-semibold hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            Canteen App
          </a>
          <a
            href="#download"
            className="block text-white font-semibold hover:text-yellow-300"
            onClick={() => setMenuOpen(false)}
          >
            User App
          </a>
          <button className="w-full px-4 py-2 rounded-full bg-yellow-400 text-black font-bold text-sm hover:bg-yellow-300 transition">
            Get App
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
