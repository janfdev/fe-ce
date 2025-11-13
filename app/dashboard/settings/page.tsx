"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Bell, Lock, User } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Pengaturan</h1>
        <p className="text-muted-foreground">
          Kelola profil dan preferensi Anda
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border">
        <button
          onClick={() => setActiveTab("profile")}
          className={`pb-3 font-medium transition-colors ${
            activeTab === "profile"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Profil
          </div>
        </button>
        <button
          onClick={() => setActiveTab("security")}
          className={`pb-3 font-medium transition-colors ${
            activeTab === "security"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Keamanan
          </div>
        </button>
        <button
          onClick={() => setActiveTab("notifications")}
          className={`pb-3 font-medium transition-colors ${
            activeTab === "notifications"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Notifikasi
          </div>
        </button>
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
              F
            </div>
            <Button variant="outline">Ubah Avatar</Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Nama Lengkap
              </label>
              <Input placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input placeholder="john@example.com" type="email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Nomor Telepon
              </label>
              <Input placeholder="+62 812 345 6789" type="tel" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Lokasi
              </label>
              <Input placeholder="Jakarta, Indonesia" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-2">
                Biodata
              </label>
              <textarea
                className="w-full border border-border rounded-lg p-3 bg-background text-foreground"
                placeholder="Ceritakan tentang diri Anda..."
                rows={4}
              />
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Simpan Perubahan
          </Button>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className="space-y-6 max-w-2xl">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">
              Ubah Password
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Password Lama
                </label>
                <div className="relative">
                  <Input type="password" placeholder="Masukkan password lama" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Password Baru
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password baru"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Konfirmasi Password
                </label>
                <Input type="password" placeholder="Konfirmasi password baru" />
              </div>
            </div>
            <Button className="mt-6 bg-primary hover:bg-primary/90">
              Perbarui Password
            </Button>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-lg font-bold text-foreground mb-4">
              Autentikasi Dua Faktor
            </h3>
            <p className="text-muted-foreground mb-4">
              Tingkatkan keamanan akun dengan autentikasi dua faktor
            </p>
            <Button variant="outline">Aktifkan 2FA</Button>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="space-y-6 max-w-2xl">
          <div className="space-y-4">
            {[
              {
                id: "course_update",
                label: "Pembaruan Kursus",
                description:
                  "Notifikasi ketika instruktur menambah materi baru",
              },
              {
                id: "assignment",
                label: "Tugas dan Kuis",
                description: "Pengingat untuk tugas dan kuis yang akan datang",
              },
              {
                id: "certificate",
                label: "Sertifikat",
                description: "Notifikasi ketika Anda mendapatkan sertifikat",
              },
              {
                id: "announcement",
                label: "Pengumuman",
                description: "Update dan pengumuman penting dari EduLearn",
              },
              {
                id: "social",
                label: "Interaksi Sosial",
                description: "Balasan pada pertanyaan dan diskusi Anda",
              },
            ].map((notif) => (
              <div
                key={notif.id}
                className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 w-5 h-5 accent-primary cursor-pointer"
                />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{notif.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {notif.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Simpan Preferensi
          </Button>
        </div>
      )}
    </div>
  );
}
