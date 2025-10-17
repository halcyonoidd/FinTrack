import React, { useState, useEffect } from 'react'
import { useFinance } from '../../hooks/useFinance'
import { Button } from '../ui/Button'
import { Input, Select, Textarea } from '../ui/Input'

/**
 * Form untuk menambah atau mengedit reminder
 */
export function ReminderForm({ reminder, onSubmit, onCancel }) {
  const { categories } = useFinance()
  
  // State form
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    dueDate: '',
    category: '',
    recurring: false,
    frequency: 'monthly',
    note: ''
  })
  
  const [errors, setErrors] = useState({})

  // Initialize form dengan data reminder jika sedang edit
  useEffect(() => {
    if (reminder) {
      setFormData({
        title: reminder.title,
        amount: reminder.amount.toString(),
        dueDate: reminder.dueDate,
        category: reminder.category,
        recurring: reminder.recurring || false,
        frequency: reminder.frequency || 'monthly',
        note: reminder.note || ''
      })
    }
  }, [reminder])

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
    
    if (!formData.title.trim()) {
      newErrors.title = 'Judul reminder harus diisi'
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Jumlah harus lebih dari 0'
    }
    
    if (!formData.dueDate) {
      newErrors.dueDate = 'Tanggal jatuh tempo harus diisi'
    }
    
    if (!formData.category) {
      newErrors.category = 'Kategori harus dipilih'
    }
    
    setErrors(newErrors)
    
    // Jika tidak ada error, submit form
    if (Object.keys(newErrors).length === 0) {
      const submitData = {
        ...formData,
        amount: parseFloat(formData.amount),
        id: reminder?.id
      }
      onSubmit(submitData)
    }
  }

  // Get available categories
  const getAvailableCategories = () => {
    return [
      ...categories.expense.map(cat => ({ value: cat, label: cat })),
      { value: 'Other', label: 'Lainnya' }
    ]
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Judul */}
      <Input
        label="Judul Reminder"
        name="title"
        placeholder="Contoh: Tagihan Listrik"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />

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

      {/* Tanggal Jatuh Tempo */}
      <Input
        label="Tanggal Jatuh Tempo"
        name="dueDate"
        type="date"
        value={formData.dueDate}
        onChange={handleChange}
        error={errors.dueDate}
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

      {/* Recurring */}
      <div className="space-y-3">
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            name="recurring"
            checked={formData.recurring}
            onChange={handleChange}
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Reminder berulang
          </span>
        </label>
        {formData.recurring && (
          <Select
            label="Frekuensi"
            name="frequency"
            value={formData.frequency}
            onChange={handleChange}
            options={[
              { value: 'weekly', label: 'Mingguan' },
              { value: 'monthly', label: 'Bulanan' },
              { value: 'yearly', label: 'Tahunan' }
            ]}
            helperText="Pilih seberapa sering reminder ini berulang"
          />
        )}
      </div>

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
          {reminder ? 'Perbarui' : 'Simpan'}
        </Button>
      </div>
    </form>
  )
}



