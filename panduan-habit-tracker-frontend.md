# 📘 Panduan Membuat Project `habit-tracker-frontend` dari Awal

Panduan ini menjelaskan langkah demi langkah cara membuat project **habit-tracker-frontend** dari nol. Project ini adalah aplikasi web **Next.js** dengan fitur **Login, Register, Dashboard Admin & User, CRUD Habit (Admin & User), serta Pencatatan Log Aktivitas Habit (HabitLog)** yang terhubung ke backend API.

---

## 📋 Daftar Isi

1. [Prasyarat](#1-prasyarat)
2. [Inisialisasi Project Next.js](#2-inisialisasi-project-nextjs)
3. [Install Dependensi Tambahan](#3-install-dependensi-tambahan)
4. [Struktur Folder Project](#4-struktur-folder-project)
5. [Konfigurasi Project](#5-konfigurasi-project)
6. [Setup Axios (Koneksi API)](#6-setup-axios-koneksi-api)
7. [Membuat Komponen Toast (Notifikasi)](#7-membuat-komponen-toast-notifikasi)
8. [Membuat Menu Sidebar (Admin & User)](#8-membuat-menu-sidebar-admin--user)
9. [Membuat Komponen Navbar & Logout](#9-membuat-komponen-navbar--logout)
10. [Membuat Komponen Sidebar](#10-membuat-komponen-sidebar)
11. [Membuat Global CSS (Styling Sidebar)](#11-membuat-global-css-styling-sidebar)
12. [Membuat Root Layout](#12-membuat-root-layout)
13. [Membuat Halaman Login](#13-membuat-halaman-login)
14. [Membuat Halaman Register](#14-membuat-halaman-register)
15. [Membuat Layout & Dashboard Admin](#15-membuat-layout--dashboard-admin)
16. [Membuat Halaman Habit Admin (List & Create)](#16-membuat-halaman-habit-admin-list--create)
17. [Membuat Layout & Dashboard User](#17-membuat-layout--dashboard-user)
18. [Membuat Halaman Harian Habit User (List & Log Check-In)](#18-membuat-harian-habit-user-list--log-check-in)
19. [Membuat Middleware Proxy (Proteksi Route)](#19-membuat-middleware-proxy-proteksi-route)
20. [Menjalankan Project](#20-menjalankan-project)

---

## 1. 🔧 Prasyarat

Pastikan sudah terinstall di komputer:

| Software | Versi Minimum | Cara Cek |
|----------|--------------|----------|
| **Node.js** | v18+ | `node -v` |
| **npm** | v9+ | `npm -v` |
| **Git** | Terbaru | `git --version` |
| **Code Editor** | VS Code (direkomendasikan) | - |

---

## 2. 🚀 Inisialisasi Project Next.js

Buka terminal, navigasi ke folder kerja kamu, lalu jalankan:

```bash
npx create-next-app@latest habit-tracker-frontend
```

Saat ditanya konfigurasi, pilih opsi berikut:

| Pertanyaan | Jawaban |
|------------|---------|
| Would you like to use TypeScript? | ✅ **Yes** |
| Would you like to use ESLint? | ✅ **Yes** |
| Would you like to use Tailwind CSS? | ❌ **No** |
| Would you like your code inside a `src/` directory? | ✅ **Yes** |
| Would you like to use App Router? | ✅ **Yes** |
| Would you like to use Turbopack for `next dev`? | (Sesuai preferensi) |
| Would you like to customize the import alias? | ✅ **Yes** → `@/*` |

Setelah selesai, masuk ke folder project:

```bash
cd habit-tracker-frontend
```

---

## 3. 📦 Install Dependensi Tambahan

Install library yang dibutuhkan:

```bash
npm install axios bootstrap lucide-react
```

Install type definitions untuk development:

```bash
npm install -D @types/bootstrap @types/axios
```

---

## 4. 📁 Struktur Folder Project

Setelah semua selesai, struktur folder project akan terlihat seperti ini:

```
habit-tracker-frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── habit/
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx        ← Form tambah habit (Admin)
│   │   │   │   └── page.tsx            ← List semua data habit
│   │   │   ├── layout.tsx              ← Layout admin (sidebar+navbar)
│   │   │   └── page.tsx                ← Dashboard admin
│   │   ├── register/
│   │   │   └── page.tsx                ← Halaman register
│   │   ├── user/
│   │   │   ├── layout.tsx              ← Layout user (sidebar+navbar)
│   │   │   └── page.tsx                ← Dashboard user (My Habits & Check-In)
│   │   ├── globals.css                 ← CSS global (sidebar styles)
│   │   ├── layout.tsx                  ← Root layout
│   │   ├── page.module.css             ← CSS module halaman utama
│   │   └── page.tsx                    ← Halaman login (halaman utama)
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── menu/
│   │   │   │   ├── admin.menu.ts       ← Konfigurasi menu admin
│   │   │   │   └── user.menu.ts        ← Konfigurasi menu user
│   │   │   ├── logout.ts               ← Server Action untuk logout
│   │   │   ├── Navbar.tsx              ← Komponen navbar
│   │   │   └── Sidebar.tsx             ← Komponen sidebar
│   │   └── toast/
│   │       └── toast.tsx               ← Komponen & fungsi toast
│   ├── lib/
│   │   └── axios.ts                    ← Konfigurasi axios instance (Port 3100)
│   ├── types/                          ← Folder untuk type definitions
│   └── proxy.ts                        ← Middleware proteksi route
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 5. ⚙️ Konfigurasi Project

### 5.1 `tsconfig.json`

Pastikan ada konfigurasi **path alias** `@/*`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

---

## 6. 🌐 Setup Axios (Koneksi API)

Buat file `src/lib/axios.ts`:

```typescript
import axios from "axios";

const baseURL = 'http://localhost:3100'

export const api = axios.create({
    baseURL
})

export default baseURL
```

---

## 7. 🔔 Membuat Komponen Toast (Notifikasi)

Buat file `src/components/toast/toast.tsx`:

```tsx
'use client'

type IToastType  =
  'primary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'

export const showToast = async (
  message: string,
  type: IToastType = 'success'
) => {
  
  const bootstrap = await import('bootstrap')
  const toastEl = document.getElementById('app-toast')
  const toastBody = document.getElementById('app-toast-body')

  if (!toastEl || !toastBody) return

  toastBody.innerText = message
  toastEl.className = `toast text-bg-${type} border-0`

  const toast = bootstrap.Toast.getOrCreateInstance(toastEl)
  toast.show()
}

export default function Toast() {
  return (
    <div className="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3">
      <div
        id="app-toast"
        className="toast text-bg-primary border-0"
      >
        <div className="d-flex">
          <div
            id="app-toast-body"
            className="toast-body"
          >
          </div>

          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            data-bs-dismiss="toast"
          />
        </div>
      </div>
    </div>
  )
}
```

---

## 8. 📋 Membuat Menu Sidebar (Admin & User)

### 8.1 Menu Admin — `src/components/layouts/menu/admin.menu.ts`

```typescript
import { ArrowDownUp, CheckSquare } from "lucide-react";

export const adminMenu = [
    { to: "/admin", icon: ArrowDownUp, label: "Dashboard" },
    { to: "/admin/habit", icon: CheckSquare, label: "Habits" }
];

export type IMenu = typeof adminMenu
```

### 8.2 Menu User — `src/components/layouts/menu/user.menu.ts`

```typescript
import { Home } from "lucide-react";

export const userMenu = [
    { to: "/user", icon: Home, label: "Dashboard" }
];
```

---

## 9. 🧭 Membuat Komponen Navbar & Logout

### 9.1 Server Action Logout — `src/components/layouts/logout.ts`

Buat file `src/components/layouts/logout.ts`:

```typescript
'use server'

import { cookies } from "next/headers"

export const logoutAction = async () => {
    const cookieStore = await cookies()
    cookieStore.delete('user')
}
```

### 9.2 Komponen Navbar — `src/components/layouts/Navbar.tsx`

Buat file `src/components/layouts/Navbar.tsx`:

```tsx
'use client'

import { useRouter } from "next/navigation";
import { logoutAction } from "./logout";

export default function Navbar(
    {
        onToggleSidebar,
        onToggleCollapse
    }: {
        onToggleSidebar: () => void,
        onToggleCollapse: () => void,
    }
) {

    const router = useRouter()

    const Logout = () => {
        logoutAction()
        router.push('/')
    }

    return (
        <nav className="navbar navbar-light bg-white border-bottom px-3">
            <div className="d-flex align-items-center gap-2">
                <button
                    className="btn btn-sm btn-outline-secondary d-md-none"
                    onClick={onToggleSidebar}
                >
                    ☰
                </button>
                <button
                    className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex"
                    onClick={onToggleCollapse}
                >
                    ☰
                </button>
                <span className="text-muted small fw-semibold">Habit Tracker</span>
            </div>

            <div className="d-flex align-items-center gap-2">
                <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={Logout}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
```

---

## 10. 📑 Membuat Komponen Sidebar

Buat file `src/components/layouts/Sidebar.tsx`:

```tsx
'use client'
import Link from "next/link";
import { IMenu } from "./menu/admin.menu";

export default function Sidebar(
    {
        isOpen,
        listMenu,
        collapsed,
        onClose
    }: {
        isOpen: boolean,
        listMenu: IMenu
        collapsed: boolean,
        onClose: () => void
    }
) {
    return (
        <div
            className={`sidebar ${isOpen ? "open" : ""} ${collapsed ? "collapsed" : ""}`}
        >
            <div className="sidebar-brand">
                {!collapsed && <span className="brand-name">Habit Tracker App</span>}
                <button
                    className="btn d-md-none ms-auto"
                    style={{ color: "white" }}
                    onClick={onClose}
                >
                    ✕
                </button>
            </div>

            <nav className="mt-2">
                <ul className="nav flex-column">
                    {listMenu.map(({ to, icon: Icon, label }) => (
                        <li className="nav-item" key={to}>
                            <Link
                                href={to}
                                className={'nav-link'}
                                onClick={onClose}
                                title={collapsed ? label : ""}
                            >
                                <span className="nav-icon"><Icon /></span>
                                {!collapsed && <span className="nav-label">{label}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
```

---

## 11. 🎨 Membuat Global CSS (Styling Sidebar)

Ganti isi file `src/app/globals.css` dengan:

```css
.sidebar {
  width: 250px;
  min-height: 100vh;
  background: linear-gradient(180deg, #1f2937 0%, #111827 100%);
  color: white;
  flex-shrink: 0;
  transition:
    width 0.25s ease,
    transform 0.3s ease;
  z-index: 1040;
  overflow: hidden;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 1.1rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  min-height: 60px;
}

.brand-name {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  white-space: nowrap;
  color: white;
}

.sidebar .nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.6);
  padding: 0.65rem 1.25rem;
  border-radius: 8px;
  margin: 2px 10px;
  transition:
    background 0.2s ease,
    color 0.2s ease;
  white-space: nowrap;
}

.sidebar .nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: white;
}

.sidebar .nav-icon {
  font-size: 1rem;
  flex-shrink: 0;
  width: 20px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar .nav-label {
  font-size: 0.875rem;
}

/* Collapsed Desktop */
.sidebar.collapsed {
  width: 64px;
}

.sidebar.collapsed .nav-link {
  justify-content: center;
  padding: 0.65rem;
  margin: 2px 6px;
}

.sidebar.collapsed .sidebar-brand {
  justify-content: center;
  padding: 1.1rem 0;
}

.main-content {
  min-height: 100vh;
}

@media (max-width: 767.98px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    transform: translateX(-250px);
    width: 250px !important;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .sidebar-backdrop {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1039;
  }

  .sidebar-backdrop.show {
    display: block;
  }
}
```

---

## 12. 📦 Membuat Root Layout

Edit file `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css'
import Toast from "@/components/toast/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Habit Tracker Dashboard",
  description: "Next.js Habit Tracker App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {children}
        <Toast />
      </body>
    </html>
  );
}
```

---

## 13. 🔐 Membuat Halaman Login

Edit file `src/app/page.tsx` (Halaman login utama):

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";
import { IUser } from "@/proxy";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await api.post<any>('/user/login', {
        username,
        password
      }, {
        withCredentials: true
      })
      showToast(res.data.message, 'success')
      const data = res.data.data as IUser
      router.push(`/${data.role.toLocaleLowerCase()}`)
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Login gagal', 'danger')
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Habit Tracker</h5>
            <p className="text-muted small mb-4">Masuk ke Akun Anda</p>
          </div>

          <form onSubmit={onLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#4f46e5", borderRadius: "8px" }}
              suppressHydrationWarning={true}
            >
              Masuk
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Belum punya akun?
          </p>
          <Link
            href="/register"
            className="btn w-100 py-2 text-white fw-semibold mt-2 text-decoration-none text-center"
            style={{ background: "#6b7280", borderRadius: "8px" }}
          >
            Daftar
          </Link>
        </div>
      </div>
    </div>
  );
}
```

---

## 14. 📝 Membuat Halaman Register

Buat file `src/app/register/page.tsx`:

```tsx
"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../lib/axios";
import { showToast } from "@/components/toast/toast";

export default function Register() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [noHp, setNoHp] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post<any>('/user/register', {
        username,
        password,
        no_telepon: noHp
      });
      showToast(res.data.message, 'success')
      router.push('/')
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Registrasi gagal', "danger");
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Register</h5>
            <p className="text-muted small mb-4">Buat Akun Habit Tracker Baru</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">No Telepon</label>
              <input
                type="text"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan No. Telepon"
                value={noHp}
                onChange={(e) => setNoHp(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#10b981", borderRadius: "8px" }}
              suppressHydrationWarning={true}
            >
              Daftar
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Sudah punya akun?
          </p>
          <Link
            href="/"
            className="btn w-100 py-2 text-white fw-semibold mt-2 text-decoration-none text-center"
            style={{ background: "#6b7280", borderRadius: "8px" }}
          >
            Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
```

---

## 15. 🛠️ Membuat Layout & Dashboard Admin

### 15.1 Layout Admin — `src/app/admin/layout.tsx`

```tsx
'use client'

import { adminMenu } from "@/components/layouts/menu/admin.menu";
import Navbar from "@/components/layouts/Navbar";
import Sidebar from "@/components/layouts/Sidebar";
import React, { useState } from "react";

export default function AdminLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>
) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div className="d-flex">
            <div
                className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <Sidebar
                isOpen={sidebarOpen}
                listMenu={adminMenu}
                collapsed={collapsed}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-grow-1 d-flex flex-column main-content">
                <Navbar
                    onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
                    onToggleCollapse={() => setCollapsed((prev) => !prev)}
                />

                <main className="p-4 flex-grow-1 bg-light">
                    {children}
                </main>
            </div>
        </div>
    )
}
```

### 15.2 Dashboard Admin — `src/app/admin/page.tsx`

```tsx
'use client'

import { api } from "@/lib/axios";
import { useEffect, useState } from "react";

interface IStats {
    totalUsers: number;
    totalHabits: number;
    totalLogs: number;
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<IStats>({ totalUsers: 0, totalHabits: 0, totalLogs: 0 });

    const fetchStats = async () => {
        try {
            const res = await api.get('/habit/admin/stats');
            setStats(res.data);
        } catch (error) {
            console.error("Gagal memuat statistik admin", error);
        }
    }

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <>
            <h1 className="h3 mb-3">Admin Dashboard</h1>
            <p className="text-muted">Ringkasan aktivitas data tracker pengguna.</p>
            <div className="row g-3 mt-2">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3 bg-primary text-white">
                        <h6>Total Pengguna</h6>
                        <h2 className="fw-bold m-0">{stats.totalUsers}</h2>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3 bg-success text-white">
                        <h6>Total Habit Aktif</h6>
                        <h2 className="fw-bold m-0">{stats.totalHabits}</h2>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm p-3 bg-warning text-white">
                        <h6>Total Log Entri</h6>
                        <h2 className="fw-bold m-0">{stats.totalLogs}</h2>
                    </div>
                </div>
            </div>
        </>
    )
}
```

---

## 16. 🎬 Halaman Habit Admin (List & Create)

### 16.1 List Habit — `src/app/admin/habit/page.tsx`

```tsx
'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface IHabit {
    id: number
    title: string
    description: string
    userId: number
    isCompleted: boolean
    created_at: string
    user: {
        username: string
    }
}

export default function HabitPageAdmin() {
    const [habits, setHabits] = useState<IHabit[]>([])

    const getHabits = async () => {
        try {
            const res = await api.get('/habit/getAllHabit')
            setHabits(res.data as IHabit[])
        } catch (error) {
            console.error(error)
        }
    }

    const deleteHabit = async (id: number) => {
        const confirmDelete = confirm('Apakah Anda yakin ingin menghapus habit ini?')
        if (confirmDelete) {
            try {
                const res = await api.delete(`/habit/delete/${id}`)
                showToast(res.data.message, 'success')
                getHabits()
            } catch (error: any) {
                showToast(error.response?.data?.message || 'Gagal menghapus habit', 'danger')
            }
        }
    }

    useEffect(() => {
        getHabits()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center">
                <h4>Data Habits (Semua User)</h4>
                <Link href={'/admin/habit/create'}>
                    <button type="button" className="btn btn-primary">Tambah Habit</button>
                </Link>
            </div>
            
            <table className="table mt-4 table-striped table-hover shadow-sm bg-white rounded">
                <thead>
                    <tr>
                        <th>Judul Habit</th>
                        <th>Deskripsi</th>
                        <th>User Pemilik</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {habits.map((habit) => (
                        <tr key={habit.id}>
                            <td>{habit.title}</td>
                            <td>{habit.description || '-'}</td>
                            <td>{habit.user?.username || 'Tidak Diketahui'}</td>
                            <td>
                                <span className={`badge bg-${habit.isCompleted ? 'success' : 'secondary'}`}>
                                    {habit.isCompleted ? 'Selesai' : 'Belum Selesai'}
                                </span>
                            </td>
                            <td>
                                <button 
                                    onClick={() => deleteHabit(habit.id)} 
                                    type="button" 
                                    className="btn btn-danger btn-sm"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
```

### 16.2 Create Habit — `src/app/admin/habit/create/page.tsx`

```tsx
'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface IUserList {
    id: number;
    username: string;
}

export default function CreateHabitAdmin() {
    const router = useRouter()
    const [title, setTitle] = useState<string>('')
    const [description, setDescription] = useState<string>('')
    const [userId, setUserId] = useState<number>(0)
    const [users, setUsers] = useState<IUserList[]>([])

    const fetchUsers = async () => {
        try {
            const res = await api.get('/user/getAllUser')
            setUsers(res.data)
        } catch (error) {
            console.error("Gagal mengambil data user", error)
        }
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (userId === 0) {
            showToast("Harap pilih user pemilik habit", "danger")
            return
        }

        try {
            const res = await api.post('/habit/create', {
                title,
                description,
                userId
            })
            showToast(res.data.message, 'success')
            router.push('/admin/habit')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal menyimpan habit', 'danger')
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <div>
            <h4 className="mb-4">Tambah Habit Baru</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit} className="card p-4 border-0 shadow-sm">
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Judul Habit</label>
                            <input
                                type="text"
                                className="form-control"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Misalnya: Minum Air 2L"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Deskripsi</label>
                            <textarea
                                className="form-control"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Keterangan tambahan..."
                                rows={3}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">User Pemilik</label>
                            <select
                                className="form-select"
                                value={userId}
                                onChange={(e) => setUserId(Number(e.target.value))}
                                required
                            >
                                <option value={0}>Pilih User...</option>
                                {users.map(u => (
                                    <option key={u.id} value={u.id}>{u.username}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Simpan Habit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
```

---

## 17. 👤 Layout & Dashboard User

### 17.1 Layout User — `src/app/user/layout.tsx`

```tsx
'use client'

import { userMenu } from "@/components/layouts/menu/user.menu";
import Navbar from "@/components/layouts/Navbar";
import Sidebar from "@/components/layouts/Sidebar";
import React, { useState } from "react";

export default function UserLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>
) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div className="d-flex">
            <div
                className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <Sidebar
                isOpen={sidebarOpen}
                listMenu={userMenu}
                collapsed={collapsed}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-grow-1 d-flex flex-column main-content">
                <Navbar
                    onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
                    onToggleCollapse={() => setCollapsed((prev) => !prev)}
                />

                <main className="p-4 flex-grow-1 bg-light">
                    {children}
                </main>
            </div>
        </div>
    )
}
```

---

## 18. 📝 Halaman Harian Habit User (List & Log Check-In)

### 18.1 Halaman Utama Habits & Check-In — `src/app/user/page.tsx`

```tsx
'use client'
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { showToast } from "@/components/toast/toast"

interface IHabit {
    id: number
    title: string
    description: string | null
    isCompleted: boolean
}

export default function UserDashboard() {
    const [habits, setHabits] = useState<IHabit[]>([])
    const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null)
    const [notes, setNotes] = useState<string>("")
    const [modalShow, setModalShow] = useState<boolean>(false)

    // Form Tambah Habit Sendiri (User)
    const [newTitle, setNewTitle] = useState<string>("")
    const [newDesc, setNewDesc] = useState<string>("")

    const getMyHabits = async () => {
        try {
            const res = await api.get('/habit/getMyHabit', { withCredentials: true })
            setHabits(res.data)
        } catch (error) {
            console.error("Gagal memuat list habit", error)
        }
    }

    const handleCreateHabit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('/habit/createMy', {
                title: newTitle,
                description: newDesc
            }, { withCredentials: true })
            showToast(res.data.message, 'success')
            setNewTitle("")
            setNewDesc("")
            getMyHabits()
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal menyimpan habit', 'danger')
        }
    }

    const openCheckInModal = (habitId: number) => {
        setSelectedHabitId(habitId)
        setNotes("")
        setModalShow(true)
    }

    const handleCheckInSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedHabitId) return

        try {
            // 1. Post log entri ke tabel HabitLog
            const resLog = await api.post('/habit-log/create', {
                habitId: selectedHabitId,
                notes: notes
            }, { withCredentials: true })

            // 2. Tandai status habit sebagai completed (isCompleted = true)
            await api.patch(`/habit/toggle/${selectedHabitId}`, {}, { withCredentials: true })

            showToast("Log Check-In berhasil disimpan!", "success")
            setModalShow(false)
            setSelectedHabitId(null)
            getMyHabits()
        } catch (error: any) {
            showToast(error.response?.data?.message || "Gagal melakukan check-in", "danger")
        }
    }

    const handleUncheck = async (habitId: number) => {
        try {
            await api.patch(`/habit/toggle/${habitId}`, {}, { withCredentials: true })
            showToast("Habit di-uncheck kembali", "info")
            getMyHabits()
        } catch (error) {
            console.error("Gagal mengubah status habit", error)
        }
    }

    useEffect(() => {
        getMyHabits()
    }, [])

    return (
        <div className="container py-2">
            <div className="row g-4">
                {/* Form Tambah Habit */}
                <div className="col-md-4">
                    <div className="card p-3 border-0 shadow-sm">
                        <h5 className="fw-bold mb-3">Habit Baru Saya</h5>
                        <form onSubmit={handleCreateHabit}>
                            <div className="mb-2">
                                <label className="form-label small fw-semibold">Judul</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="Misal: Lari Pagi"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Deskripsi</label>
                                <textarea
                                    className="form-control form-control-sm"
                                    value={newDesc}
                                    onChange={(e) => setNewDesc(e.target.value)}
                                    placeholder="Keterangan..."
                                    rows={2}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary btn-sm w-100">Tambah</button>
                        </form>
                    </div>
                </div>

                {/* List Habits */}
                <div className="col-md-8">
                    <div className="card p-3 border-0 shadow-sm">
                        <h5 className="fw-bold mb-3">Habits Saya Hari Ini</h5>
                        {habits.length === 0 ? (
                            <p className="text-muted text-center py-4">Belum ada habit ditambahkan. Yuk buat di sebelah kiri!</p>
                        ) : (
                            <div className="list-group list-group-flush">
                                {habits.map(h => (
                                    <div key={h.id} className="list-group-item d-flex justify-content-between align-items-center py-3">
                                        <div>
                                            <h6 className={`mb-1 fw-bold ${h.isCompleted ? 'text-decoration-line-through text-muted' : ''}`}>
                                                {h.title}
                                            </h6>
                                            <small className="text-muted">{h.description || 'Tidak ada deskripsi'}</small>
                                        </div>
                                        <div>
                                            {h.isCompleted ? (
                                                <button 
                                                    onClick={() => handleUncheck(h.id)} 
                                                    className="btn btn-sm btn-outline-secondary"
                                                >
                                                    Batalkan Selesai
                                                </button>
                                            ) : (
                                                <button 
                                                    onClick={() => openCheckInModal(h.id)} 
                                                    className="btn btn-sm btn-success"
                                                >
                                                    Check-In Log
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal Input Catatan Log Check-in */}
            {modalShow && (
                <div className="modal show d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">Catatan Log Check-In</h5>
                                <button type="button" className="btn-close" onClick={() => setModalShow(false)}></button>
                            </div>
                            <form onSubmit={handleCheckInSubmit}>
                                <div className="modal-body">
                                    <p className="small text-muted">Tambahkan catatan aktivitas hari ini untuk log habit Anda.</p>
                                    <div className="mb-3">
                                        <label className="form-label small fw-semibold">Catatan (Notes)</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            placeholder="Contoh: Berhasil minum 2 liter air putih segar!"
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalShow(false)}>Batal</button>
                                    <button type="submit" className="btn btn-success btn-sm">Simpan & Selesaikan</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
```

---

## 19. 🛡️ Membuat Middleware Proxy (Proteksi Route)

Buat file `src/proxy.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";

export type IRole = 'ADMIN' | 'USER'
export interface IUser {
    username: string
    role: IRole
    no_telepon: string
}

export default function proxy(request: NextRequest) {
    const userCookie = request.cookies.get("user")?.value;

    const { pathname } = request.nextUrl;
    const toUserPage = pathname.startsWith("/user")
    const toAdminPage = pathname.startsWith("/admin")
    const isNeedSession = toUserPage || toAdminPage

    if (isNeedSession) {
        if (!userCookie) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        const user = JSON.parse(userCookie) as IUser

        if (toAdminPage && user.role !== 'ADMIN')
            return NextResponse.redirect(new URL("/", request.url));
        if (toUserPage && user.role !== 'USER')
            return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next()
}
```

---

## 20. ▶️ Menjalankan Project

### Langkah 1: Pastikan Backend Running

Backend API server harus aktif berjalan di `http://localhost:3100`.

### Langkah 2: Jalankan Development Server

Instal dependensi dan jalankan compiler server lokal:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di web browser Anda.
