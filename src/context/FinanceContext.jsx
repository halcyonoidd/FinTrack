import React, { createContext, useContext, useReducer, useEffect } from 'react'
import sampleData from '../data/sampleData.json'

// Initial state untuk aplikasi finance
const initialState = {
  // Data transaksi
  transactions: [],
  // Data budget
  budgets: [],
  // Data reminder
  reminders: [],
  // Kategori yang tersedia
  categories: {
    income: ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other'],
    expense: ['Housing', 'Food', 'Transportation', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Insurance', 'Education', 'Other']
  },
  // User preferences
  user: null,
  theme: 'light', // 'light' atau 'dark'
  // Loading states
  loading: false,
  error: null
}

// Action types untuk reducer
const ActionTypes = {
  // Transaction actions
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  UPDATE_TRANSACTION: 'UPDATE_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  SET_TRANSACTIONS: 'SET_TRANSACTIONS',
  
  // Budget actions
  ADD_BUDGET: 'ADD_BUDGET',
  UPDATE_BUDGET: 'UPDATE_BUDGET',
  DELETE_BUDGET: 'DELETE_BUDGET',
  SET_BUDGETS: 'SET_BUDGETS',
  
  // Reminder actions
  ADD_REMINDER: 'ADD_REMINDER',
  UPDATE_REMINDER: 'UPDATE_REMINDER',
  DELETE_REMINDER: 'DELETE_REMINDER',
  SET_REMINDERS: 'SET_REMINDERS',
  
  // User & settings actions
  SET_USER: 'SET_USER',
  SET_THEME: 'SET_THEME',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  
  // Data management
  LOAD_SAMPLE_DATA: 'LOAD_SAMPLE_DATA',
  CLEAR_ALL_DATA: 'CLEAR_ALL_DATA',
  EXPORT_DATA: 'EXPORT_DATA',
  IMPORT_DATA: 'IMPORT_DATA'
}

// Reducer function untuk mengelola state
function financeReducer(state, action) {
  switch (action.type) {
    // Transaction cases
    case ActionTypes.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      }
    
    case ActionTypes.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map(transaction =>
          transaction.id === action.payload.id ? action.payload : transaction
        )
      }
    
    case ActionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
      }
    
    case ActionTypes.SET_TRANSACTIONS:
      return {
        ...state,
        transactions: action.payload
      }
    
    // Budget cases
    case ActionTypes.ADD_BUDGET:
      return {
        ...state,
        budgets: [...state.budgets, action.payload]
      }
    
    case ActionTypes.UPDATE_BUDGET:
      return {
        ...state,
        budgets: state.budgets.map(budget =>
          budget.id === action.payload.id ? action.payload : budget
        )
      }
    
    case ActionTypes.DELETE_BUDGET:
      return {
        ...state,
        budgets: state.budgets.filter(budget => budget.id !== action.payload)
      }
    
    case ActionTypes.SET_BUDGETS:
      return {
        ...state,
        budgets: action.payload
      }
    
    // Reminder cases
    case ActionTypes.ADD_REMINDER:
      return {
        ...state,
        reminders: [...state.reminders, action.payload]
      }
    
    case ActionTypes.UPDATE_REMINDER:
      return {
        ...state,
        reminders: state.reminders.map(reminder =>
          reminder.id === action.payload.id ? action.payload : reminder
        )
      }
    
    case ActionTypes.DELETE_REMINDER:
      return {
        ...state,
        reminders: state.reminders.filter(reminder => reminder.id !== action.payload)
      }
    
    case ActionTypes.SET_REMINDERS:
      return {
        ...state,
        reminders: action.payload
      }
    
    // User & settings cases
    case ActionTypes.SET_USER:
      return {
        ...state,
        user: action.payload
      }
    
    case ActionTypes.SET_THEME:
      return {
        ...state,
        theme: action.payload
      }
    
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      }
    
    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload
      }
    
    // Data management cases
    case ActionTypes.LOAD_SAMPLE_DATA:
      return {
        ...state,
        transactions: sampleData.transactions,
        budgets: sampleData.budgets,
        reminders: sampleData.reminders,
        categories: sampleData.categories
      }
    
    case ActionTypes.CLEAR_ALL_DATA:
      return {
        ...state,
        transactions: [],
        budgets: [],
        reminders: []
      }
    
    case ActionTypes.IMPORT_DATA:
      return {
        ...state,
        transactions: action.payload.transactions || [],
        budgets: action.payload.budgets || [],
        reminders: action.payload.reminders || [],
        categories: action.payload.categories || state.categories
      }
    
    default:
      return state
  }
}

// Context creation
const FinanceContext = createContext()

// Provider component
export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = () => {
      try {
        // Load theme preference
        const savedTheme = localStorage.getItem('fintrack-theme')
        if (savedTheme) {
          dispatch({ type: ActionTypes.SET_THEME, payload: savedTheme })
        }

        // Load user data
        const savedUser = localStorage.getItem('fintrack-user')
        if (savedUser) {
          dispatch({ type: ActionTypes.SET_USER, payload: JSON.parse(savedUser) })
        }

        // Load finance data
        const savedTransactions = localStorage.getItem('fintrack-transactions')
        const savedBudgets = localStorage.getItem('fintrack-budgets')
        const savedReminders = localStorage.getItem('fintrack-reminders')

        if (savedTransactions) {
          dispatch({ type: ActionTypes.SET_TRANSACTIONS, payload: JSON.parse(savedTransactions) })
        }
        if (savedBudgets) {
          dispatch({ type: ActionTypes.SET_BUDGETS, payload: JSON.parse(savedBudgets) })
        }
        if (savedReminders) {
          dispatch({ type: ActionTypes.SET_REMINDERS, payload: JSON.parse(savedReminders) })
        }

        // If no data exists, load sample data
        if (!savedTransactions && !savedBudgets && !savedReminders) {
          dispatch({ type: ActionTypes.LOAD_SAMPLE_DATA })
        }
      } catch (error) {
        console.error('Error loading data from localStorage:', error)
        dispatch({ type: ActionTypes.SET_ERROR, payload: 'Failed to load saved data' })
      }
    }

    loadData()
  }, [])

  // Save data to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('fintrack-theme', state.theme)
      if (state.user) {
        localStorage.setItem('fintrack-user', JSON.stringify(state.user))
      }
      localStorage.setItem('fintrack-transactions', JSON.stringify(state.transactions))
      localStorage.setItem('fintrack-budgets', JSON.stringify(state.budgets))
      localStorage.setItem('fintrack-reminders', JSON.stringify(state.reminders))
    } catch (error) {
      console.error('Error saving data to localStorage:', error)
    }
  }, [state.theme, state.user, state.transactions, state.budgets, state.reminders])

  // Action creators
  const actions = {
    // Transaction actions
    addTransaction: (transaction) => {
      const newTransaction = {
        ...transaction,
        id: Date.now().toString(),
        date: transaction.date || new Date().toISOString().split('T')[0]
      }
      dispatch({ type: ActionTypes.ADD_TRANSACTION, payload: newTransaction })
    },

    updateTransaction: (transaction) => {
      dispatch({ type: ActionTypes.UPDATE_TRANSACTION, payload: transaction })
    },

    deleteTransaction: (id) => {
      dispatch({ type: ActionTypes.DELETE_TRANSACTION, payload: id })
    },

    // Budget actions
    addBudget: (budget) => {
      const newBudget = {
        ...budget,
        id: Date.now().toString()
      }
      dispatch({ type: ActionTypes.ADD_BUDGET, payload: newBudget })
    },

    updateBudget: (budget) => {
      dispatch({ type: ActionTypes.UPDATE_BUDGET, payload: budget })
    },

    deleteBudget: (id) => {
      dispatch({ type: ActionTypes.DELETE_BUDGET, payload: id })
    },

    // Reminder actions
    addReminder: (reminder) => {
      const newReminder = {
        ...reminder,
        id: Date.now().toString(),
        isCompleted: false
      }
      dispatch({ type: ActionTypes.ADD_REMINDER, payload: newReminder })
    },

    updateReminder: (reminder) => {
      dispatch({ type: ActionTypes.UPDATE_REMINDER, payload: reminder })
    },

    deleteReminder: (id) => {
      dispatch({ type: ActionTypes.DELETE_REMINDER, payload: id })
    },

    // User & settings actions
    setUser: (user) => {
      dispatch({ type: ActionTypes.SET_USER, payload: user })
    },

    setTheme: (theme) => {
      dispatch({ type: ActionTypes.SET_THEME, payload: theme })
      // Apply theme to document
      if (theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },

    // Data management actions
    loadSampleData: () => {
      dispatch({ type: ActionTypes.LOAD_SAMPLE_DATA })
    },

    clearAllData: () => {
      dispatch({ type: ActionTypes.CLEAR_ALL_DATA })
    },

    exportData: () => {
      const data = {
        transactions: state.transactions,
        budgets: state.budgets,
        reminders: state.reminders,
        categories: state.categories,
        user: state.user,
        theme: state.theme,
        exportDate: new Date().toISOString()
      }
      return data
    },

    importData: (data) => {
      dispatch({ type: ActionTypes.IMPORT_DATA, payload: data })
    }
  }

  const value = {
    ...state,
    ...actions
  }

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  )
}

// Custom hook untuk menggunakan context
export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }
  return context
}

export default FinanceContext



