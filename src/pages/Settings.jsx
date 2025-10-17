import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings as SettingsIcon, 
  User, 
  Download, 
  Upload, 
  Trash2, 
  Sun, 
  Moon,
  Database,
  FileText,
  AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal, ModalFooter } from '../components/ui/Modal'
import { useFinance } from '../hooks/useFinance'
import { useToast } from '../hooks/useToast'

/**
 * Halaman Settings - Pengaturan aplikasi dan data management
 */
export function Settings() {
  const { 
    user, 
    theme, 
    setUser, 
    setTheme, 
    exportData, 
    importData, 
    loadSampleData, 
    clearAllData 
  } = useFinance()
  
  const { success, error } = useToast()
  
  // State untuk modal
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)
  const [isClearModalOpen, setIsClearModalOpen] = useState(false)
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false)
  
  // State untuk form user
  const [userForm, setUserForm] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })

  // Handle update user
  const handleUpdateUser = () => {
    if (!userForm.name.trim()) {
      error('Nama tidak boleh kosong')
      return
    }
    
    setUser(userForm)
    success('Profil berhasil diperbarui')
    setIsUserModalOpen(false)
  }

  // Handle export data
  const handleExportData = () => {
    try {
      const data = exportData()
      const dataStr = JSON.stringify(data, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `fintrack-backup-${new Date().toISOString().split('T')[0]}.json`
      link.click()
      URL.revokeObjectURL(url)
      success('Data berhasil diekspor')
    } catch (err) {
      error('Gagal mengekspor data')
    }
  }

  // Handle import data
  const handleImportData = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        importData(data)
        success('Data berhasil diimpor')
        setIsImportModalOpen(false)
      } catch (err) {
        error('File tidak valid atau rusak')
      }
    }
    reader.readAsText(file)
  }

  // Handle clear all data
  const handleClearAllData = () => {
    clearAllData()
    success('Semua data berhasil dihapus')
    setIsClearModalOpen(false)
  }

  // Handle load sample data
  const handleLoadSampleData = () => {
    loadSampleData()
    success('Sample data berhasil dimuat')
    setIsSampleModalOpen(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Kelola pengaturan aplikasi dan data Anda
        </p>
      </motion.div>

      {/* User Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Profil Pengguna</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Nama
                </p>
                <p className="text-lg text-gray-900 dark:text-gray-100">
                  {user?.name || 'Belum diatur'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </p>
                <p className="text-lg text-gray-900 dark:text-gray-100">
                  {user?.email || 'Belum diatur'}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsUserModalOpen(true)}
              >
                <User className="h-4 w-4 mr-2" />
                Edit Profil
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5" />
              <span>Tampilan</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Tema
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setTheme('light')}
                    className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                      theme === 'light'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-dark-600 hover:border-gray-400'
                    }`}
                  >
                    <div className="text-center">
                      <Sun className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium">Light</div>
                    </div>
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`p-4 rounded-lg border-2 transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-dark-600 hover:border-gray-400'
                    }`}
                  >
                    <div className="text-center">
                      <Moon className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium">Dark</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Data Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5" />
              <span>Manajemen Data</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant="outline"
                onClick={handleExportData}
                className="justify-start"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setIsImportModalOpen(true)}
                className="justify-start"
              >
                <Upload className="h-4 w-4 mr-2" />
                Import Data
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setIsSampleModalOpen(true)}
                className="justify-start"
              >
                <FileText className="h-4 w-4 mr-2" />
                Load Sample Data
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setIsClearModalOpen(true)}
                className="justify-start text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Tentang FinTrack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                FinTrack adalah aplikasi manajemen keuangan pribadi yang membantu Anda 
                mengelola pemasukan, pengeluaran, budget, dan reminder dengan mudah.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-300">Versi</p>
                  <p className="text-gray-600 dark:text-gray-400">1.0.0</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-300">Framework</p>
                  <p className="text-gray-600 dark:text-gray-400">React + Vite</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* User Profile Modal */}
      <Modal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        title="Edit Profil"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Nama"
            value={userForm.name}
            onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
            placeholder="Masukkan nama Anda"
          />
          <Input
            label="Email"
            type="email"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            placeholder="Masukkan email Anda"
          />
        </div>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setIsUserModalOpen(false)}
          >
            Batal
          </Button>
          <Button onClick={handleUpdateUser}>
            Simpan
          </Button>
        </ModalFooter>
      </Modal>

      {/* Import Data Modal */}
      <Modal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        title="Import Data"
        size="md"
      >
        <div className="space-y-4">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  Peringatan
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  Import data akan mengganti semua data yang ada. Pastikan Anda sudah 
                  melakukan backup data sebelumnya.
                </p>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Pilih File Backup
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 dark:file:bg-primary-900/30 dark:file:text-primary-300"
            />
          </div>
        </div>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setIsImportModalOpen(false)}
          >
            Batal
          </Button>
        </ModalFooter>
      </Modal>

      {/* Clear Data Modal */}
      <Modal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Hapus Semua Data"
        size="md"
      >
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                  Peringatan Kritis
                </p>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                  Tindakan ini akan menghapus semua data termasuk transaksi, budget, 
                  dan reminder. Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Apakah Anda yakin ingin menghapus semua data? Pastikan Anda sudah 
            melakukan backup data sebelumnya.
          </p>
        </div>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setIsClearModalOpen(false)}
          >
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={handleClearAllData}
          >
            Hapus Semua Data
          </Button>
        </ModalFooter>
      </Modal>

      {/* Load Sample Data Modal */}
      <Modal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        title="Load Sample Data"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Load sample data akan menambahkan data contoh untuk demo. 
            Data yang sudah ada tidak akan dihapus.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Sample data termasuk transaksi, budget, dan reminder contoh 
              untuk membantu Anda memahami fitur aplikasi.
            </p>
          </div>
        </div>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setIsSampleModalOpen(false)}
          >
            Batal
          </Button>
          <Button onClick={handleLoadSampleData}>
            Load Sample Data
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}



