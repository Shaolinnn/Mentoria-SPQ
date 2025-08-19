import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'

export default function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {/* Logo como SVG para melhor performance */}
          <svg className="w-10 h-10 text-primary-600 dark:text-primary-400" viewBox="0 0 24 24">
            {/* Seu logo personalizado aqui */}
            <path fill="currentColor" d="..." />
          </svg>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            Mentoria SPQ
          </h1>
        </div>
        
        <nav className="flex items-center space-x-6">
          <a 
            href="#form" 
            className="hidden sm:inline-block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
          >
            Inscreva-se
          </a>
          
          <button
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {mounted && (theme === 'dark' ? (
              <SunIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <MoonIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ))}
          </button>
        </nav>
      </div>
    </header>
  )
}