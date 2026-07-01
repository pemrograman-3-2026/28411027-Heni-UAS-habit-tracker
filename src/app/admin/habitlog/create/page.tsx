'use client'
import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { showToast } from "@/components/toast/toast"
import { IHabit } from "../../habit/page"

export default function AdminCreateHabitLogPage () {
    
    const router = useRouter()
    const [habits, setHabits] = useState<IHabit[]>([])
    const [habitId, setHabitId] = useState('')
    const [notes, setNotes] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    
    const getHabits = async () => {
        try {
            const res = await api.get('habit/get-all') 
            setHabits(res.data)
        } catch (error) {
            console.error("Gagal mengambil data habit:", error)
        }
    }

    useEffect(() => {
        getHabits()
    }, [])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        
        if (!habitId) {
            showToast("Pilih kebiasaan terlebih dahulu!", 'danger')
            return
        }

        setIsLoading(true)
        try {
            const payload = {
                habitId: Number(habitId),
                notes: notes,
                date: new Date() 
            }

            const res = await api.post('habitlog/create', payload) 
            
            showToast(res.data?.message || "Habit Log berhasil disimpan!", 'success')
            
            router.push('/dashboard') 
        } catch (error) {
            console.error(error)
            showToast("Gagal menyimpan log harian.", 'danger')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="container py-4">
            <h4>Tambah Catatan Kebiasaan Baru </h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
            
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Pilih Kebiasaan</label>
                            <select 
                                name="habitId" 
                                className="form-control"
                                onChange={e => setHabitId(e.target.value)}
                                defaultValue={""}
                            >
                                <option disabled value="">-- Pilih Habit --</option>
                                {habits.map((habit: any) => (
                                    <option value={habit.id} key={habit.id}>
                                        {habit.name || habit.title || habit.habit || `Habit #${habit.id}`}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Catatan Kemajuan (Notes)</label>
                            <textarea 
                                name="notes"
                                className="form-control"
                                placeholder="Contoh: Hari pertama, semangat!"
                                onChange={(e) => setNotes(e.target.value)}
                                rows={4}
                            ></textarea>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="btn btn-success fw-semibold"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Menyimpan...' : 'Simpan Log Hari Ini'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}