import React, { useState, useEffect } from 'react'
import { useFinance } from '../../hooks/useFinance'
import { Button } from '../ui/Button'
import { Input, Select } from '../ui/Input'

/**
 * Form untuk menambah atau mengedit budget
 */
export function BudgetForm({ budget, onSubmit, onCancel }) {
  const { categories } = useFinance()
  
  // State form
  const [formData, setFormData] = useState({
    category: '',
    limit: '',
    period: 'monthly'
  })
  
  const [errors, setErrors] = useState({})

  // Initialize form dengan data budget jika sedang edit
  useEffect(() => {
    if (budget) {
      setFormData({
        category: budget.category,
        limit: budget.limit.toString(),
        period: budget.period || 'monthly'
      })
    }
  }, [budget])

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
    
    if (!formData.category) {
      newErrors.category = 'Kategori harus dipilih'
    }
    
    if (!formData.limit || parseFloat(formData.limit) <= 0) {
      newErrors.limit = 'Limit budget harus lebih dari 0'
    }
    
    setErrors(newErrors)
    
    // Jika tidak ada error, submit form
    if (Object.keys(newErrors).length === 0) {
      const submitData = {
        ...formData,
        limit: parseFloat(formData.limit),
        id: budget?.id
      }
      onSubmit(submitData)
    }
  }

  // Get available categories (hanya expense categories)
  const getAvailableCategories = () => {
    return categories.expense.map(cat => ({ value: cat, label: cat }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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

      {/* Limit Budget */}
      <Input
        label="Limit Budget"
        name="limit"
        type="number"
        placeholder="Masukkan limit budget"
        value={formData.limit}
        onChange={handleChange}
        error={errors.limit}
        helperText="Masukkan jumlah maksimal yang boleh dikeluarkan untuk kategori ini"
        required
      />

      {/* Periode */}
      <Select
        label="Periode"
        name="period"
        value={formData.period}
        onChange={handleChange}
        options={[
          { value: 'monthly', label: 'Bulanan' },
          { value: 'weekly', label: 'Mingguan' },
          { value: 'yearly', label: 'Tahunan' }
        ]}
        helperText="Pilih periode untuk budget ini"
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
          {budget ? 'Perbarui' : 'Simpan'}
        </Button>
      </div>
    </form>
  )
}



