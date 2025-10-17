import React, { useState, useEffect } from 'react'
import { useFinance } from '../../hooks/useFinance'
import { Button } from '../ui/Button'
import { Input, Select, Textarea } from '../ui/Input'

/**
 * Form untuk menambah atau mengedit transaksi
 */
export function TransactionForm({ transaction, onSubmit, onCancel }) {
  const { categories, formatDateForInput } = useFinance()
  
  // State form
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    note: ''
  })
  
  const [errors, setErrors] = useState({})

  // Initialize form dengan data transaksi jika sedang edit
  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount.toString(),
        category: transaction.category,
        date: formatDateForInput(transaction.date),
        note: transaction.note || ''
      })
    }
  }, [transaction, formatDateForInput])

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error ketika user mulai mengetik
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validasi form
    const newErrors = {}
    
    if (!formData.type) {
      newErrors.type = 'Tipe transaksi harus dipilih'
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Jumlah harus lebih dari 0'
    }
    
    if (!formData.category) {
      newErrors.category = 'Kategori harus dipilih'
    }
    
    if (!formData.date) {
      newErrors.date = 'Tanggal harus diisi'
    }
    
    setErrors(newErrors)
    
    // Jika tidak ada error, submit form
    if (Object.keys(newErrors).length === 0) {
      const submitData = {
        ...formData,
        amount: parseFloat(formData.amount),
        id: transaction?.id
      }
      onSubmit(submitData)
    }
  }

  // Get available categories berdasarkan tipe
  const getAvailableCategories = () => {
    return formData.type === 'income' 
      ? categories.income.map(cat => ({ value: cat, label: cat }))
      : categories.expense.map(cat => ({ value: cat, label: cat }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tipe Transaksi */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tipe Transaksi <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleChange({ target: { name: 'type', value: 'income' } })}
            className={`p-3 rounded-lg border-2 transition-colors duration-200 ${
              formData.type === 'income'
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                : 'border-gray-300 dark:border-dark-600 hover:border-gray-400 dark:hover:border-dark-500'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">💰</div>
              <div className="font-medium">Pemasukan</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => handleChange({ target: { name: 'type', value: 'expense' } })}
            className={`p-3 rounded-lg border-2 transition-colors duration-200 ${
              formData.type === 'expense'
                ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                : 'border-gray-300 dark:border-dark-600 hover:border-gray-400 dark:hover:border-dark-500'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">💸</div>
              <div className="font-medium">Pengeluaran</div>
            </div>
          </button>
        </div>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.type}</p>
        )}
      </div>

      {/* Jumlah */}
      <Input
        label="Jumlah"
        name="amount"
        type="number"
        placeholder="Masukkan jumlah"
        value={formData.amount}
        onChange={handleChange}
        error={errors.amount}
        required
      />

      {/* Kategori */}
      <Select
        label="Kategori"
        name="category"
        placeholder="Pilih kategori"
        value={formData.category}
        onChange={handleChange}
        options={getAvailableCategories()}
        error={errors.category}
        required
      />

      {/* Tanggal */}
      <Input
        label="Tanggal"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
        required
      />

      {/* Catatan */}
      <Textarea
        label="Catatan"
        name="note"
        placeholder="Tambahkan catatan (opsional)"
        value={formData.note}
        onChange={handleChange}
        rows={3}
      />

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-dark-700">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Batal
        </Button>
        <Button
          type="submit"
        >
          {transaction ? 'Perbarui' : 'Simpan'}
        </Button>
      </div>
    </form>
  )
}



