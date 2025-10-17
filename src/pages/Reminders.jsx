import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Bell, 
  Calendar, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  Edit,
  Trash2
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Modal, ModalFooter } from '../components/ui/Modal'
import { useFinance } from '../hooks/useFinance'
import { useToast } from '../hooks/useToast'
import { ReminderForm } from '../components/forms/ReminderForm'

/**
 * Halaman Reminders - Kelola reminder dan notifikasi
 */
export function Reminders() {
  const { 
    reminders, 
    dueReminders,
    categories, 
    addReminder, 
    updateReminder, 
    deleteReminder,
    formatCurrency,
    formatDate,
    validateReminder
  } = useFinance()
  
  const { success, error } = useToast()
  
  // State untuk modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingReminder, setEditingReminder] = useState(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [reminderToDelete, setReminderToDelete] = useState(null)

  // Handle tambah reminder
  const handleAddReminder = (reminderData) => {
    const validation = validateReminder(reminderData)
    if (!validation.isValid) {
      error('Data reminder tidak valid')
      return
    }

    addReminder(reminderData)
    success('Reminder berhasil ditambahkan')
    setIsModalOpen(false)
  }

  // Handle edit reminder
  const handleEditReminder = (reminderData) => {
    const validation = validateReminder(reminderData)
    if (!validation.isValid) {
      error('Data reminder tidak valid')
      return
    }

    updateReminder(reminderData)
    success('Reminder berhasil diperbarui')
    setIsModalOpen(false)
    setEditingReminder(null)
  }

  // Handle delete reminder
  const handleDeleteReminder = () => {
    if (reminderToDelete) {
      deleteReminder(reminderToDelete.id)
      success('Reminder berhasil dihapus')
      setIsDeleteModalOpen(false)
      setReminderToDelete(null)
    }
  }

  // Handle toggle completion
  const handleToggleCompletion = (reminder) => {
    updateReminder({
      ...reminder,
      isCompleted: !reminder.isCompleted
    })
    success(`Reminder ${reminder.isCompleted ? 'dibuka kembali' : 'diselesaikan'}`)
  }

  // Open edit modal
  const openEditModal = (reminder) => {
    setEditingReminder(reminder)
    setIsModalOpen(true)
  }

  // Open delete modal
  const openDeleteModal = (reminder) => {
    setReminderToDelete(reminder)
    setIsDeleteModalOpen(true)
  }

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false)
    setEditingReminder(null)
  }

  // Filter reminders
  const activeReminders = reminders.filter(r => !r.isCompleted)
  const completedReminders = reminders.filter(r => r.isCompleted)

  // Check if reminder is overdue
  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date()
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
            Reminders
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Kelola reminder dan notifikasi tagihan
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tambah Reminder
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Bell className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Reminders
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {reminders.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Jatuh Tempo
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {dueReminders.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Selesai
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {completedReminders.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Due Reminders Alert */}
      {dueReminders.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
            <CardHeader>
              <CardTitle className="text-red-800 dark:text-red-200">
                ⚠️ Reminder Jatuh Tempo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dueReminders.map((reminder) => (
                  <div key={reminder.id} className="flex items-center justify-between p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <div>
                      <h4 className="font-medium text-red-800 dark:text-red-200">
                        {reminder.title}
                      </h4>
                      <p className="text-sm text-red-600 dark:text-red-400">
                        Jatuh tempo: {formatDate(reminder.dueDate)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-red-800 dark:text-red-200">
                        {formatCurrency(reminder.amount)}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => handleToggleCompletion(reminder)}
                      >
                        Selesaikan
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Active Reminders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Reminder Aktif</CardTitle>
          </CardHeader>
          <CardContent>
            {activeReminders.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Tidak ada reminder aktif
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Tambahkan reminder untuk tagihan atau pengingat penting
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Reminder
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeReminders.map((reminder) => (
                  <div key={reminder.id} className={`border rounded-lg p-4 ${
                    isOverdue(reminder.dueDate) 
                      ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20'
                      : 'border-gray-200 dark:border-dark-700'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                            {reminder.title}
                          </h3>
                          {isOverdue(reminder.dueDate) && (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          )}
                          {reminder.recurring && (
                            <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">
                              Berulang
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(reminder.dueDate)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {formatCurrency(reminder.amount)}
                            </span>
                          </div>
                          <span className="text-xs bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">
                            {reminder.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleCompletion(reminder)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditModal(reminder)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDeleteModal(reminder)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Completed Reminders */}
      {completedReminders.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Reminder Selesai</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {completedReminders.map((reminder) => (
                  <div key={reminder.id} className="border border-gray-200 dark:border-dark-700 rounded-lg p-4 opacity-75">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-through">
                            {reminder.title}
                          </h3>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(reminder.dueDate)}</span>
                          </div>
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {formatCurrency(reminder.amount)}
                          </span>
                          <span className="text-xs bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">
                            {reminder.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleCompletion(reminder)}
                        >
                          <Clock className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDeleteModal(reminder)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Add/Edit Reminder Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingReminder ? 'Edit Reminder' : 'Tambah Reminder'}
        size="md"
      >
        <ReminderForm
          reminder={editingReminder}
          onSubmit={editingReminder ? handleEditReminder : handleAddReminder}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Hapus Reminder"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Apakah Anda yakin ingin menghapus reminder ini? Tindakan ini tidak dapat dibatalkan.
          </p>
          {reminderToDelete && (
            <div className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg">
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {reminderToDelete.title}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formatCurrency(reminderToDelete.amount)} - {formatDate(reminderToDelete.dueDate)}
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
            onClick={handleDeleteReminder}
          >
            Hapus
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}



