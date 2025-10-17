import { useMemo } from 'react'
import { useFinance as useFinanceContext } from '../context/FinanceContext'

/**
 * Custom hook untuk operasi finance dan kalkulasi
 * Memisahkan logic bisnis dari komponen UI
 */
export function useFinance() {
  const context = useFinanceContext()

  // Kalkulasi saldo total berdasarkan transaksi
  const calculateBalance = useMemo(() => {
    const totalIncome = context.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const totalExpense = context.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
    
    return totalIncome - totalExpense
  }, [context.transactions])

  // Kalkulasi summary bulanan
  const getMonthlySummary = useMemo(() => {
    const currentDate = new Date()
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()

    const monthlyTransactions = context.transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear
    })

    const monthlyIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const monthlyExpense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    return {
      income: monthlyIncome,
      expense: monthlyExpense,
      balance: monthlyIncome - monthlyExpense,
      transactionCount: monthlyTransactions.length
    }
  }, [context.transactions])

  // Kalkulasi summary berdasarkan kategori
  const getCategorySummary = useMemo(() => {
    const categoryTotals = {}
    
    context.transactions.forEach(transaction => {
      const { category, amount, type } = transaction
      if (!categoryTotals[category]) {
        categoryTotals[category] = { income: 0, expense: 0 }
      }
      categoryTotals[category][type] += amount
    })

    return categoryTotals
  }, [context.transactions])

  // Data untuk chart saldo over time (7 hari terakhir)
  const getBalanceOverTime = useMemo(() => {
    const last7Days = []
    const today = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      
      // Hitung saldo kumulatif sampai tanggal tersebut
      const transactionsUpToDate = context.transactions.filter(t => t.date <= dateStr)
      const balance = transactionsUpToDate.reduce((sum, t) => {
        return sum + (t.type === 'income' ? t.amount : -t.amount)
      }, 0)
      
      last7Days.push({
        date: dateStr,
        balance: balance,
        day: date.toLocaleDateString('id-ID', { weekday: 'short' })
      })
    }
    
    return last7Days
  }, [context.transactions])

  // Data untuk pie chart pengeluaran per kategori
  const getExpenseByCategory = useMemo(() => {
    const currentDate = new Date()
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()

    const monthlyExpenses = context.transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      return transaction.type === 'expense' &&
             transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear
    })

    const categoryTotals = {}
    monthlyExpenses.forEach(transaction => {
      const { category, amount } = transaction
      categoryTotals[category] = (categoryTotals[category] || 0) + amount
    })

    return Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount,
      percentage: 0 // Will be calculated in component
    }))
  }, [context.transactions])

  // Cek budget vs actual spending
  const getBudgetStatus = useMemo(() => {
    const currentDate = new Date()
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()

    const monthlyExpenses = context.transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      return transaction.type === 'expense' &&
             transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear
    })

    return context.budgets.map(budget => {
      const actualSpending = monthlyExpenses
        .filter(t => t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0)
      
      const percentage = budget.limit > 0 ? (actualSpending / budget.limit) * 100 : 0
      const isOverBudget = actualSpending > budget.limit
      const isNearLimit = percentage >= 80 && percentage < 100

      return {
        ...budget,
        actualSpending,
        percentage: Math.round(percentage),
        isOverBudget,
        isNearLimit,
        remaining: budget.limit - actualSpending
      }
    })
  }, [context.budgets, context.transactions])

  // Filter transaksi berdasarkan kriteria
  const filterTransactions = (filters = {}) => {
    let filtered = [...context.transactions]

    // Filter berdasarkan tipe
    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type)
    }

    // Filter berdasarkan kategori
    if (filters.category) {
      filtered = filtered.filter(t => t.category === filters.category)
    }

    // Filter berdasarkan tanggal
    if (filters.startDate) {
      filtered = filtered.filter(t => t.date >= filters.startDate)
    }
    if (filters.endDate) {
      filtered = filtered.filter(t => t.date <= filters.endDate)
    }

    // Filter berdasarkan range amount
    if (filters.minAmount) {
      filtered = filtered.filter(t => t.amount >= filters.minAmount)
    }
    if (filters.maxAmount) {
      filtered = filtered.filter(t => t.amount <= filters.maxAmount)
    }

    // Sort berdasarkan tanggal (terbaru dulu)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date))

    return filtered
  }

  // Cek reminder yang sudah due
  const getDueReminders = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    return context.reminders.filter(reminder => 
      !reminder.isCompleted && reminder.dueDate <= today
    )
  }, [context.reminders])

  // Format currency untuk display
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  // Format date untuk display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Format date untuk input
  const formatDateForInput = (dateString) => {
    return new Date(dateString).toISOString().split('T')[0]
  }

  // Validasi transaksi
  const validateTransaction = (transaction) => {
    const errors = {}
    
    if (!transaction.type || !['income', 'expense'].includes(transaction.type)) {
      errors.type = 'Tipe transaksi harus dipilih'
    }
    
    if (!transaction.amount || transaction.amount <= 0) {
      errors.amount = 'Jumlah harus lebih dari 0'
    }
    
    if (!transaction.category) {
      errors.category = 'Kategori harus dipilih'
    }
    
    if (!transaction.date) {
      errors.date = 'Tanggal harus diisi'
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }

  // Validasi budget
  const validateBudget = (budget) => {
    const errors = {}
    
    if (!budget.category) {
      errors.category = 'Kategori harus dipilih'
    }
    
    if (!budget.limit || budget.limit <= 0) {
      errors.limit = 'Limit budget harus lebih dari 0'
    }
    
    // Cek apakah budget untuk kategori yang sama sudah ada
    const existingBudget = context.budgets.find(b => 
      b.category === budget.category && b.id !== budget.id
    )
    if (existingBudget) {
      errors.category = 'Budget untuk kategori ini sudah ada'
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }

  // Validasi reminder
  const validateReminder = (reminder) => {
    const errors = {}
    
    if (!reminder.title) {
      errors.title = 'Judul reminder harus diisi'
    }
    
    if (!reminder.amount || reminder.amount <= 0) {
      errors.amount = 'Jumlah harus lebih dari 0'
    }
    
    if (!reminder.dueDate) {
      errors.dueDate = 'Tanggal jatuh tempo harus diisi'
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }

  return {
    // Context data
    ...context,
    
    // Calculated values
    balance: calculateBalance,
    monthlySummary: getMonthlySummary,
    categorySummary: getCategorySummary,
    balanceOverTime: getBalanceOverTime,
    expenseByCategory: getExpenseByCategory,
    budgetStatus: getBudgetStatus,
    dueReminders: getDueReminders,
    
    // Utility functions
    filterTransactions,
    formatCurrency,
    formatDate,
    formatDateForInput,
    validateTransaction,
    validateBudget,
    validateReminder
  }
}



