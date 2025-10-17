import React from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Target
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { BalanceChart } from '../components/charts/BalanceChart'
import { ExpenseChart } from '../components/charts/ExpenseChart'
import { useFinance } from '../hooks/useFinance'

/**
 * Halaman Dashboard - Overview keuangan dengan charts dan statistik
 */
export function Dashboard() {
  try {
    const { 
      balance, 
      monthlySummary, 
      budgetStatus, 
      dueReminders,
      formatCurrency 
    } = useFinance()

    // Debug: Log the data to console
    console.log('Dashboard data:', {
      balance,
      monthlySummary,
      budgetStatus,
      dueReminders
    })

  // Statistik cards
  const stats = [
    {
      title: 'Saldo Total',
      value: balance,
      icon: DollarSign,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      title: 'Pemasukan Bulan Ini',
      value: monthlySummary.income,
      icon: TrendingUp,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      title: 'Pengeluaran Bulan Ini',
      value: monthlySummary.expense,
      icon: TrendingDown,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30'
    },
    {
      title: 'Total Transaksi',
      value: monthlySummary.transactionCount,
      icon: CreditCard,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Overview keuangan dan analisis pengeluaran Anda
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {stat.title === 'Total Transaksi' 
                          ? stat.value 
                          : formatCurrency(stat.value)
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <BalanceChart />
        <ExpenseChart />
      </motion.div>

      {/* Budget Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Status Budget</CardTitle>
          </CardHeader>
          <CardContent>
            {budgetStatus.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Belum ada budget yang diatur</p>
                <p className="text-sm">Mulai dengan membuat budget untuk kategori pengeluaran Anda</p>
              </div>
            ) : (
              <div className="space-y-4">
                {budgetStatus.map((budget) => (
                  <div key={budget.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {budget.category}
                      </span>
                      <div className="flex items-center space-x-2">
                        {budget.isOverBudget && (
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        {budget.isNearLimit && !budget.isOverBudget && (
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        )}
                        {!budget.isOverBudget && !budget.isNearLimit && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {formatCurrency(budget.actualSpending)} / {formatCurrency(budget.limit)}
                        </span>
                      </div>
                    </div>
                    <ProgressBar
                      value={budget.actualSpending}
                      max={budget.limit}
                      color={
                        budget.isOverBudget ? 'danger' : 
                        budget.isNearLimit ? 'warning' : 'success'
                      }
                      showLabel={false}
                    />
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-400">
                        {budget.percentage}% digunakan
                      </span>
                      <span className={`font-medium ${
                        budget.isOverBudget ? 'text-red-600 dark:text-red-400' :
                        budget.isNearLimit ? 'text-yellow-600 dark:text-yellow-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {budget.isOverBudget 
                          ? `Melebihi ${formatCurrency(Math.abs(budget.remaining))}`
                          : `Sisa ${formatCurrency(budget.remaining)}`
                        }
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Due Reminders */}
      {dueReminders.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="text-orange-800 dark:text-orange-200">
                Reminder Jatuh Tempo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dueReminders.map((reminder) => (
                  <div key={reminder.id} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div>
                      <h4 className="font-medium text-orange-800 dark:text-orange-200">
                        {reminder.title}
                      </h4>
                      <p className="text-sm text-orange-600 dark:text-orange-400">
                        Jatuh tempo: {new Date(reminder.dueDate).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <span className="font-semibold text-orange-800 dark:text-orange-200">
                      {formatCurrency(reminder.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
  } catch (error) {
    console.error('Dashboard error:', error)
    return (
      <div className="space-y-8">
        <div className="text-center py-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Error Loading Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            There was an error loading the dashboard. Please try refreshing the page.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Error: {error.message}
          </p>
        </div>
      </div>
    )
  }
}



