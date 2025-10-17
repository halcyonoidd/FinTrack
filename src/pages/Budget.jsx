import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Target, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  TrendingDown
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Modal, ModalFooter } from '../components/ui/Modal'
import { useFinance } from '../hooks/useFinance'
import { useToast } from '../hooks/useToast'
import { BudgetForm } from '../components/forms/BudgetForm'

/**
 * Halaman Budget - Kelola budget per kategori
 */
export function Budget() {
  const { 
    budgets, 
    budgetStatus, 
    categories, 
    addBudget, 
    updateBudget, 
    deleteBudget,
    formatCurrency,
    validateBudget
  } = useFinance()
  
  const { success, error } = useToast()
  
  // State untuk modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBudget, setEditingBudget] = useState(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [budgetToDelete, setBudgetToDelete] = useState(null)

  // Handle tambah budget
  const handleAddBudget = (budgetData) => {
    const validation = validateBudget(budgetData)
    if (!validation.isValid) {
      error('Data budget tidak valid')
      return
    }

    addBudget(budgetData)
    success('Budget berhasil ditambahkan')
    setIsModalOpen(false)
  }

  // Handle edit budget
  const handleEditBudget = (budgetData) => {
    const validation = validateBudget(budgetData)
    if (!validation.isValid) {
      error('Data budget tidak valid')
      return
    }

    updateBudget(budgetData)
    success('Budget berhasil diperbarui')
    setIsModalOpen(false)
    setEditingBudget(null)
  }

  // Handle delete budget
  const handleDeleteBudget = () => {
    if (budgetToDelete) {
      deleteBudget(budgetToDelete.id)
      success('Budget berhasil dihapus')
      setIsDeleteModalOpen(false)
      setBudgetToDelete(null)
    }
  }

  // Open edit modal
  const openEditModal = (budget) => {
    setEditingBudget(budget)
    setIsModalOpen(true)
  }

  // Open delete modal
  const openDeleteModal = (budget) => {
    setBudgetToDelete(budget)
    setIsDeleteModalOpen(true)
  }

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false)
    setEditingBudget(null)
  }

  // Statistik budget
  const totalBudget = budgets.reduce((sum, budget) => sum + budget.limit, 0)
  const totalSpent = budgetStatus.reduce((sum, status) => sum + status.actualSpending, 0)
  const overBudgetCount = budgetStatus.filter(status => status.isOverBudget).length
  const nearLimitCount = budgetStatus.filter(status => status.isNearLimit).length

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
            Budget
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Kelola budget dan pantau pengeluaran per kategori
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tambah Budget
        </Button>
      </motion.div>

      {/* Budget Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Budget
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {formatCurrency(totalBudget)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Terpakai
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {formatCurrency(totalSpent)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Hampir Limit
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {nearLimitCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Melebihi Budget
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {overBudgetCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Budget List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Daftar Budget</CardTitle>
          </CardHeader>
          <CardContent>
            {budgetStatus.length === 0 ? (
              <div className="text-center py-12">
                <Target className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Belum ada budget
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Mulai dengan membuat budget untuk kategori pengeluaran Anda
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Budget Pertama
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {budgetStatus.map((budget) => (
                  <div key={budget.id} className="border border-gray-200 dark:border-dark-700 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {budget.category}
                        </h3>
                        {budget.isOverBudget && (
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                        )}
                        {budget.isNearLimit && !budget.isOverBudget && (
                          <AlertTriangle className="h-5 w-5 text-yellow-500" />
                        )}
                        {!budget.isOverBudget && !budget.isNearLimit && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditModal(budget)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDeleteModal(budget)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Hapus
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <ProgressBar
                        value={budget.actualSpending}
                        max={budget.limit}
                        color={
                          budget.isOverBudget ? 'danger' : 
                          budget.isNearLimit ? 'warning' : 'success'
                        }
                        showLabel={false}
                      />
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          {formatCurrency(budget.actualSpending)} dari {formatCurrency(budget.limit)}
                        </span>
                        <span className={`font-medium ${
                          budget.isOverBudget ? 'text-red-600 dark:text-red-400' :
                          budget.isNearLimit ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-green-600 dark:text-green-400'
                        }`}>
                          {budget.percentage}% digunakan
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 dark:text-gray-400">
                          {budget.isOverBudget 
                            ? `Melebihi ${formatCurrency(Math.abs(budget.remaining))}`
                            : `Sisa ${formatCurrency(budget.remaining)}`
                          }
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          budget.isOverBudget 
                            ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                            : budget.isNearLimit 
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                            : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        }`}>
                          {budget.isOverBudget ? 'Melebihi Budget' :
                           budget.isNearLimit ? 'Hampir Limit' : 'Aman'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Add/Edit Budget Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingBudget ? 'Edit Budget' : 'Tambah Budget'}
        size="md"
      >
        <BudgetForm
          budget={editingBudget}
          onSubmit={editingBudget ? handleEditBudget : handleAddBudget}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Hapus Budget"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Apakah Anda yakin ingin menghapus budget ini? Tindakan ini tidak dapat dibatalkan.
          </p>
          {budgetToDelete && (
            <div className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg">
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {budgetToDelete.category}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Limit: {formatCurrency(budgetToDelete.limit)}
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
            onClick={handleDeleteBudget}
          >
            Hapus
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}



