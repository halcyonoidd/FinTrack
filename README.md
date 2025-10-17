# FinTrack - Personal Finance Manager

FinTrack adalah aplikasi web frontend untuk manajemen keuangan pribadi yang dibangun dengan React, Vite, dan Tailwind CSS. Aplikasi ini memungkinkan pengguna untuk mencatat pemasukan & pengeluaran, mengelola budgeting & reminder, melihat dashboard interaktif dengan chart, dan memiliki dark/light mode.

## 🚀 Fitur Utama

### 📊 Dashboard Interaktif
- Ringkasan saldo, pemasukan, dan pengeluaran bulanan
- Grafik garis untuk saldo over time (7 hari terakhir)
- Pie chart untuk proporsi kategori pengeluaran
- Tooltip & legend interaktif

### 💳 Manajemen Transaksi
- Tambah, edit, hapus transaksi (pemasukan/pengeluaran)
- Filter berdasarkan tanggal, kategori, dan tipe
- Pencarian transaksi
- Export data ke JSON

### 🎯 Budget Planning
- Buat budget per kategori dengan limit bulanan
- Indikator progress bar dan peringatan
- Status budget (aman, hampir limit, melebihi budget)
- Summary budget vs actual spending

### 🔔 Reminder & Notifikasi
- Tambah reminder/recurring reminder
- Notifikasi UI untuk reminder yang jatuh tempo
- Kategori reminder dan frekuensi berulang
- Status completion tracking

### 🌙 Dark/Light Mode
- Toggle global theme
- Simpan preferensi di localStorage
- Smooth transition antar mode

### 💾 Data Persistence
- Semua data disimpan di localStorage
- Export/import JSON untuk backup/restore
- Sample data untuk demo

## 🛠️ Tech Stack

- **Frontend**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Notifications**: React Hot Toast
- **State Management**: React Context + Custom Hooks

## 📁 Struktur Project

```
src/
├── components/
│   ├── ui/                 # Komponen UI dasar
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Table.jsx
│   │   └── Toast.jsx
│   ├── layout/             # Layout components
│   │   ├── Layout.jsx
│   │   └── Navbar.jsx
│   ├── charts/             # Chart components
│   │   ├── BalanceChart.jsx
│   │   └── ExpenseChart.jsx
│   └── forms/              # Form components
│       ├── TransactionForm.jsx
│       ├── BudgetForm.jsx
│       └── ReminderForm.jsx
├── context/                # React Context
│   └── FinanceContext.jsx
├── hooks/                  # Custom hooks
│   ├── useFinance.js
│   └── useToast.js
├── pages/                  # Halaman aplikasi
│   ├── Home.jsx
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── Budget.jsx
│   ├── Reminders.jsx
│   └── Settings.jsx
├── data/                   # Sample data
│   └── sampleData.json
├── App.jsx                 # Komponen utama
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (versi 16 atau lebih baru)
- npm atau yarn

### Installation

1. **Navigasi ke folder Fintrack**
   ```bash
   cd Fintrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Jalankan development server**
   
   **Opsi 1: Menggunakan npm**
   ```bash
   npm run dev
   ```
   
   **Opsi 2: Menggunakan batch file (Windows)**
   ```bash
   start-project.bat
   ```
   
   **Opsi 3: Menggunakan yarn**
   ```bash
   yarn dev
   ```

4. **Buka browser**
   ```
   http://localhost:3000
   ```

### 📁 Struktur Folder
```
Data Coding Cursor/
└── Fintrack/                 # Folder utama project
    ├── src/                  # Source code
    ├── public/               # Static assets
    ├── dist/                 # Build output
    ├── node_modules/         # Dependencies
    ├── package.json          # Project configuration
    ├── start-project.bat     # Windows startup script
    └── README.md             # Documentation
```

### Build untuk Production

```bash
npm run build
# atau
yarn build
```

## 📱 Cara Menggunakan

### 1. Dashboard
- Lihat ringkasan keuangan Anda
- Pantau saldo, pemasukan, dan pengeluaran
- Analisis grafik saldo dan pengeluaran per kategori

### 2. Transaksi
- Klik "Tambah Transaksi" untuk menambah transaksi baru
- Pilih tipe (Pemasukan/Pengeluaran)
- Isi jumlah, kategori, tanggal, dan catatan
- Gunakan filter untuk mencari transaksi tertentu

### 3. Budget
- Buat budget untuk kategori pengeluaran
- Set limit bulanan untuk setiap kategori
- Pantau progress dan peringatan budget

### 4. Reminder
- Tambah reminder untuk tagihan atau pengingat
- Set tanggal jatuh tempo dan frekuensi berulang
- Tandai reminder sebagai selesai

### 5. Settings
- Edit profil pengguna
- Toggle dark/light mode
- Export/import data
- Load sample data untuk demo

## 🎨 Design System

### Colors
- **Primary**: #0ea5e9 (Cyan)
- **Success**: #22c55e (Green)
- **Warning**: #f59e0b (Yellow)
- **Danger**: #ef4444 (Red)
- **Dark**: #0f172a (Navy)

### Typography
- **Font**: Inter (primary), Poppins (secondary)
- **Responsive**: Mobile-first approach

### Components
- **Card**: Container dengan shadow dan border
- **Button**: Multiple variants (primary, secondary, outline, ghost)
- **Input**: Form controls dengan validation
- **Modal**: Dialog dengan overlay
- **ProgressBar**: Linear dan circular progress
- **Table**: Data display dengan sorting
- **Toast**: Notification system

