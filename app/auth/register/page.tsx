"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Заповніть всі поля");
      return;
    }

    try {
      registerUser(name, email, password);
      router.push("/profile");
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow space-y-5"
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">eLibrary</div>
          <div className="text-gray-500 mt-1">Створити обліковий запис</div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label className="text-sm text-gray-600">Імʼя</label>
          <input
            className="w-full border rounded-lg px-4 py-2 mt-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg px-4 py-2 mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Пароль</label>
          <input
            type="password"
            className="w-full border rounded-lg px-4 py-2 mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition">
          Зареєструватися
        </button>

        <div className="text-center text-sm text-gray-500">
          Вже маєш акаунт?{" "}
          <Link href="/auth/login" className="text-blue-600 hover:underline">
            Увійти
          </Link>
        </div>
      </form>
    </div>
  );
}
