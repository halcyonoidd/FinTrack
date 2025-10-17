import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  CreditCard, 
  Target, 
  Bell, 
  BarChart3,
  ArrowRight,
  DollarSign,
  TrendingDown
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useFinance } from '../hooks/useFinance'

/**
 * Halaman Home - Landing page dengan overview cepat
 */
export function Home() {
  const { balance, monthlySummary, dueReminders } = useFinance()

  // Feature cards
  const features = [
    {
      icon: BarChart3,
      title: 'Dashboard Interaktif',
      description: 'Lihat grafik saldo dan analisis keuangan Anda',
      link: '/dashboard',
      color: 'text-blue-500'
    },
    {
      icon: CreditCard,
      title: 'Kelola Transaksi',
      description: 'Catat pemasukan dan pengeluaran dengan mudah',
      link: '/transactions',
      color: 'text-green-500'
    },
    {
      icon: Target,
      title: 'Budget Planning',
      description: 'Atur budget dan pantau pengeluaran per kategori',
      link: '/budget',
      color: 'text-purple-500'
    },
    {
      icon: Bell,
      title: 'Reminder & Notifikasi',
      description: 'Jangan lupa tagihan dan pengingat penting',
      link: '/reminders',
      color: 'text-orange-500'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Selamat Datang di FinTrack
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Kelola keuangan pribadi Anda dengan mudah dan efisien
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Saldo Total
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(balance)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Pemasukan Bulan Ini
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(monthlySummary.income)}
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
                  Pengeluaran Bulan Ini
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(monthlySummary.expense)}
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
          <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Bell className="h-6 w-6 text-orange-600 dark:text-orange-400 mr-3" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200">
                    Ada {dueReminders.length} reminder yang sudah jatuh tempo
                  </h3>
                  <p className="text-orange-600 dark:text-orange-400">
                    Segera periksa halaman Reminders untuk detail lebih lanjut
                  </p>
                </div>
                <Link to="/reminders">
                  <Button variant="outline" size="sm">
                    Lihat Reminders
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              <Card hover className="h-full">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-3 rounded-lg bg-gray-100 dark:bg-dark-700 mb-4 ${feature.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {feature.description}
                  </p>
                  <Link to={feature.link}>
                    <Button variant="outline" size="sm" className="w-full">
                      Mulai
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-center"
      >
        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Mulai Kelola Keuangan Anda
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Pilih aksi yang ingin Anda lakukan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/transactions">
                <Button size="lg">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Tambah Transaksi
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Lihat Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}



