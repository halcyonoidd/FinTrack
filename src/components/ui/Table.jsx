import React from 'react'

/**
 * Komponen Table untuk menampilkan data dalam bentuk tabel
 */
export function Table({ children, className = '' }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-700">
        {children}
      </table>
    </div>
  )
}

/**
 * Table Header
 */
export function TableHeader({ children, className = '' }) {
  return (
    <thead className={`bg-gray-50 dark:bg-dark-800 ${className}`}>
      {children}
    </thead>
  )
}

/**
 * Table Body
 */
export function TableBody({ children, className = '' }) {
  return (
    <tbody className={`bg-white dark:bg-dark-900 divide-y divide-gray-200 dark:divide-dark-700 ${className}`}>
      {children}
    </tbody>
  )
}

/**
 * Table Row
 */
export function TableRow({ children, className = '', onClick }) {
  const baseClasses = 'hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors duration-150'
  const clickableClasses = onClick ? 'cursor-pointer' : ''
  
  return (
    <tr 
      className={`${baseClasses} ${clickableClasses} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </tr>
  )
}

/**
 * Table Header Cell
 */
export function TableHeaderCell({ children, className = '', sortable = false, onSort }) {
  const sortableClasses = sortable ? 'cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-dark-700' : ''
  
  return (
    <th 
      className={`px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider ${sortableClasses} ${className}`}
      onClick={sortable ? onSort : undefined}
    >
      {children}
    </th>
  )
}

/**
 * Table Cell
 */
export function TableCell({ children, className = '' }) {
  return (
    <td className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 ${className}`}>
      {children}
    </td>
  )
}

/**
 * Empty State untuk tabel kosong
 */
export function TableEmptyState({ 
  message = 'Tidak ada data',
  description = 'Belum ada data yang tersedia',
  icon: Icon,
  action
}) {
  return (
    <tr>
      <td colSpan="100%" className="px-6 py-12 text-center">
        <div className="flex flex-col items-center">
          {Icon && (
            <div className="mb-4 p-3 bg-gray-100 dark:bg-dark-700 rounded-full">
              <Icon className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
          )}
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
            {message}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            {description}
          </p>
          {action}
        </div>
      </td>
    </tr>
  )
}



