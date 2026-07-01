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
            const res = await api.get('/habit/get-all')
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