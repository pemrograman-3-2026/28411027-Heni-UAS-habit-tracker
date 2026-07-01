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