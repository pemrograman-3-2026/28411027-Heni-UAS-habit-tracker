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