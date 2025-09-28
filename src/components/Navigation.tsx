'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-12 py-4">
          <Link 
            href="/" 
            className={`font-medium text-lg transition-colors relative group ${
              pathname === '/' 
                ? 'text-gray-900' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Gallery
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-gray-900 transition-all ${
              pathname === '/' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            href="/contact" 
            className={`font-medium text-lg transition-colors relative group ${
              pathname === '/contact' 
                ? 'text-gray-900' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Contact
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-gray-900 transition-all ${
              pathname === '/contact' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
        </div>
      </nav>
    </header>
  )
}
