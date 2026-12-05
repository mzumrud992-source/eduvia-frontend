import { useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store/store";
import { useGetMeQuery, useUpdatePhotoMutation } from "../store/api";
import { resizeImage } from "../lib/image";
import Avatar from "./Avatar";

function MyProfile() {
  const user = useSelector((s: RootState) => s.auth.user);
  const { data: me, isLoading } = useGetMeQuery(undefined, { skip: !user });
  const [updatePhoto, { isLoading: saving }] = useUpdatePhotoMutation();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!user || user.role !== "teacher") return <Navigate to="/login" replace />;
  if (isLoading || !me) return <p className="p-6">Yüklənir...</p>;

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage("");
    setError("");

    try {
      const photo = await resizeImage(file);
      await updatePhoto(photo).unwrap();
      setMessage("Şəkil yeniləndi");
    } catch (err) {
      const apiMessage = (err as { data?: { message?: string } }).data?.message;
      setError(apiMessage ?? (err as Error).message ?? "Xəta baş verdi");
    }
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h2 className="mb-6 text-2xl font-bold text-emerald-900">Mənim profilim</h2>

      <div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <Avatar name={me.name} photo={me.photo} size={96} />
        <div>
          <p className="font-semibold">{me.name}</p>
          <p className="mb-3 text-sm text-gray-600">{me.email}</p>
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            disabled={saving}
            className="text-sm"
          />
        </div>
      </div>

      {message && <p className="mt-3 text-sm text-emerald-700">{message}</p>}
      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default MyProfile;