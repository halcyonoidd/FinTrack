import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Download,
  Upload
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Select } from '../components/ui/Input'
import { Modal, ModalFooter } from '../components/ui/Modal'
import { Table, TableHeader, TableBody, TableRow, TableHeaderCell, TableCell, TableEmptyState } from '../components/ui/Table'
import { useFinance } from '../hooks/useFinance'
import { useToast } from '../hooks/useToast'
import { TransactionForm } from '../components/forms/TransactionForm'

/**
 * Halaman Transactions - Kelola transaksi pemasukan dan pengeluaran
 */
export function Transactions() {
  const { 
    transactions, 
    categories, 
    addTransaction, 
    updateTransaction, 
    deleteTransaction,
    filterTransactions,
    formatCurrency,
    formatDate,
    validateTransaction
  } = useFinance()
  
  const { success, error } = useToast()
  
  // State untuk modal dan form
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState(null)
  
  // State untuk filter
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    startDate: '',
    endDate: ''
  })
  
  // State untuk search
  const [searchTerm, setSearchTerm] = useState('')

  // Filter transaksi berdasarkan kriteria
  const filteredTransactions = filterTransactions({
    ...filters,
    search: searchTerm
  }).filter(transaction => {
    if (!searchTerm) return true
    return (
      transaction.note?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  // Handle tambah transaksi
  const handleAddTransaction = (transactionData) => {
    const validation = validateTransaction(transactionData)
    if (!validation.isValid) {
      error('Data transaksi tidak valid')
      return
    }

    addTransaction(transactionData)
    success('Transaksi berhasil ditambahkan')
    setIsModalOpen(false)
  }

  // Handle edit transaksi
  const handleEditTransaction = (transactionData) => {
    const validation = validateTransaction(transactionData)
    if (!validation.isValid) {
      error('Data transaksi tidak valid')
      return
    }

    updateTransaction(transactionData)
    success('Transaksi berhasil diperbarui')
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  // Handle delete transaksi
  const handleDeleteTransaction = () => {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete.id)
      success('Transaksi berhasil dihapus')
      setIsDeleteModalOpen(false)
      setTransactionToDelete(null)
    }
  }

  // Open edit modal
  const openEditModal = (transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  // Open delete modal
  const openDeleteModal = (transaction) => {
    setTransactionToDelete(transaction)
    setIsDeleteModalOpen(true)
  }

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  // Clear filters
  const clearFilters = () => {
    setFilters({
      type: '',
      category: '',
      startDate: '',
      endDate: ''
    })
    setSearchTerm('')
  }

  // Export data
  const exportData = () => {
    const dataStr = JSON.stringify(filteredTransactions, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `transactions-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
    success('Data berhasil diekspor')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Transactions
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Kelola pemasukan dan pengeluaran Anda
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={exportData}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button
            onClick={() => setIsModalOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Tambah Transaksi
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Input
                placeholder="Cari transaksi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
              
              <Select
                placeholder="Semua Tipe"
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                options={[
                  { value: 'income', label: 'Pemasukan' },
                  { value: 'expense', label: 'Pengeluaran' }
                ]}
              />
              
              <Select
                placeholder="Semua Kategori"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                options={[
                  ...categories.income.map(cat => ({ value: cat, label: cat })),
                  ...categories.expense.map(cat => ({ value: cat, label: cat }))
                ]}
              />
              
              <Input
                type="date"
                placeholder="Tanggal Mulai"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              />
              
              <Input
                type="date"
                placeholder="Tanggal Akhir"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              />
            </div>
            
            <div className="mt-4 flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
              >
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transactions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Tanggal</TableHeaderCell>
                  <TableHeaderCell>Tipe</TableHeaderCell>
                  <TableHeaderCell>Kategori</TableHeaderCell>
                  <TableHeaderCell>Jumlah</TableHeaderCell>
                  <TableHeaderCell>Catatan</TableHeaderCell>
                  <TableHeaderCell>Aksi</TableHeaderCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableEmptyState
                    message="Tidak ada transaksi"
                    description="Belum ada transaksi yang sesuai dengan filter"
                    icon={Search}
                    action={
                      <Button onClick={() => setIsModalOpen(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Tambah Transaksi Pertama
                      </Button>
                    }
                  />
                ) : (
                  filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        {formatDate(transaction.date)}
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          transaction.type === 'income'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                        </span>
                      </TableCell>
                      <TableCell>
                        {transaction.category}
                      </TableCell>
                      <TableCell>
                        <span className={`font-medium ${
                          transaction.type === 'income'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </span>
                      </TableCell>
                      <TableCell>
                        {transaction.note || '-'}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditModal(transaction)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteModal(transaction)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Add/Edit Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
        size="md"
      >
        <TransactionForm
          transaction={editingTransaction}
          onSubmit={editingTransaction ? handleEditTransaction : handleAddTransaction}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Hapus Transaksi"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan.
          </p>
          {transactionToDelete && (
            <div className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg">
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {transactionToDelete.category}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formatCurrency(transactionToDelete.amount)} - {formatDate(transactionToDelete.date)}
              </p>
            </div>
          )}
        </div>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setIsDeleteModalOpen(false)}
          >
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteTransaction}
          >
            Hapus
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}



