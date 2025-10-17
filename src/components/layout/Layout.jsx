import React, { useState } from 'react'
import { Navbar } from './Navbar'
import { ToastContainer } from '../ui/Toast'
import { useToast } from '../../hooks/useToast'

/**
 * Layout utama untuk aplikasi
 */
export function Layout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { toasts, removeToast } = useToast()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Navbar 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}



