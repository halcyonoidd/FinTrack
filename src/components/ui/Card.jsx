import React from 'react'
import { motion } from 'framer-motion'

/**
 * Komponen Card untuk container konten
 * Mendukung animasi dan styling yang konsisten
 */
export function Card({ 
  children, 
  className = '', 
  padding = 'p-6', 
  hover = false,
  onClick,
  ...props 
}) {
  const baseClasses = 'card'
  const hoverClasses = hover ? 'hover:shadow-md transition-shadow duration-200' : ''
  const clickableClasses = onClick ? 'cursor-pointer' : ''
  
  const cardClasses = `${baseClasses} ${padding} ${hoverClasses} ${clickableClasses} ${className}`.trim()

  const CardComponent = (
    <div className={cardClasses} onClick={onClick} {...props}>
      {children}
    </div>
  )

  if (hover || onClick) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {CardComponent}
      </motion.div>
    )
  }

  return CardComponent
}

/**
 * Card Header untuk judul dan aksi
 */
export function CardHeader({ children, className = '' }) {
  return (
    <div className={`mb-4 ${className}`}>
      {children}
    </div>
  )
}

/**
 * Card Title untuk judul card
 */
export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-lg font-semibold text-gray-900 dark:text-gray-100 ${className}`}>
      {children}
    </h3>
  )
}

/**
 * Card Content untuk konten utama
 */
export function CardContent({ children, className = '' }) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

/**
 * Card Footer untuk aksi atau info tambahan
 */
export function CardFooter({ children, className = '' }) {
  return (
    <div className={`mt-4 pt-4 border-t border-gray-200 dark:border-dark-700 ${className}`}>
      {children}
    </div>
  )
}



