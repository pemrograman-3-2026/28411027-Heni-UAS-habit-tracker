'use client'
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { showToast } from "@/components/toast/toast"
import { IHabit } from "../admin/habit/page"

export default function UserDashboard() {
    const [habits, setHabits] = useState<IHabit[]>([])
    const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null)
    const [notes, setNotes] = useState<string>("")
    const [modalShow, setModalShow] = useState<boolean>(false)
    const [newTitle, setNewTitle] = useState<string>("")
    const [newDesc, setNewDesc] = useState<string>("")

    const getMyHabits = async () => {
        try {
            const res = await api.get('/habit/get-all')
            setHabits(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleCreateHabit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('/habit/create', {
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
            const resLog = await api.post('/habit-log/create', {
                habitId: selectedHabitId,
                notes: notes
            }, { withCredentials: true })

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