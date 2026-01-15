"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getFavorites } from "@/lib/favorites";
import { getCurrentUser, logoutUser } from "@/services/auth.service";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const user = getCurrentUser();
  const favorites = getFavorites();

  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 space-y-8">
      {/* Профіль */}
      <div className="bg-white rounded-xl border p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
            {user.name[0].toUpperCase()}
          </div>

          <div>
            <div className="font-semibold text-lg">{user.name}</div>
            <div className="text-sm text-gray-500">{user.email}</div>
          </div>
        </div>

        <button
          onClick={() => {
            logoutUser();
            router.push("/auth/login");
          }}
          className="border rounded-lg px-4 py-2 hover:bg-gray-50 transition"
        >
          Вийти
        </button>
      </div>

      {/* Улюблені книги */}
      <div className="bg-white rounded-xl border p-6">
        <h2 className="text-lg font-semibold mb-4">
          Збережені книги ({favorites.length})
        </h2>

        {favorites.length === 0 ? (
          <div className="text-gray-500 text-sm">
            У вас ще немає збережених книг
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {favorites.map((book) => (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="group border rounded-lg overflow-hidden hover:shadow-md transition"
              >
                <div className="h-56 overflow-hidden bg-gray-100">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="p-2">
                  <div className="font-medium text-sm line-clamp-2">
                    {book.title}
                  </div>
                  <div className="text-xs text-gray-500">
                    {book.author}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
