"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../lib/axios";
import { showToast } from "@/components/toast/toast";

export default function Register() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [no_telepon, setno_telepon] = useState('')
  const router = useRouter()

  const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()

    try {
      const res = await api.post('/user/register', {
        username,
        password,
        no_telepon: no_telepon
      })
      showToast(res.data.message, 'success')
      router.push('/')
    } catch (error: any) {
      showToast(error.response.data.message, 'danger')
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
            <p className="text-muted small mb-4">Daftarkan Akun Habit Tracker Anda</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">No Telepon</label>
              <input
                type="text"
                name="no_telepon"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan No Telepon"
                value={no_telepon}
                onChange={(e) => setno_telepon(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#204136", borderRadius: "8px" }}
            >
              Daftar
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-2">
            Sudah punya akun?
          </p>
          
          <Link 
            href={'/'}
            className="btn w-100 py-2 text-white fw-semibold text-center d-block"
            style={{ background: "#222e3d", borderRadius: "8px", textDecoration: "none" }}
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}