import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetTeachersQuery } from "../store/api";
import Avatar from "./Avatar";

function Teachers() {
  const [form, setForm] = useState({ subject: "", city: "", maxPrice: "" });
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data: teachers, isLoading, isError } = useGetTeachersQuery(filters);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.subject.trim()) next.subject = form.subject.trim();
    if (form.city.trim()) next.city = form.city.trim();
    if (form.maxPrice.trim()) next.maxPrice = form.maxPrice.trim();
    setFilters(next);
  };

  const handleReset = () => {
    setForm({ subject: "", city: "", maxPrice: "" });
    setFilters({});
  };

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h2 className="mb-6 text-2xl font-bold text-emerald-900">Müəllimlər</h2>

      <form
        onSubmit={handleSearch}
        className="mb-8 grid gap-3 rounded-xl bg-white p-4 sm:grid-cols-4"
      >
        <input
          name="subject"
          placeholder="Fənn"
          value={form.subject}
          onChange={handleChange}
          className="rounded-lg border p-3"
        />
        <input
          name="city"
          placeholder="Şəhər"
          value={form.city}
          onChange={handleChange}
          className="rounded-lg border p-3"
        />
        <input
          name="maxPrice"
          type="number"
          placeholder="Maks. qiymət (AZN)"
          value={form.maxPrice}
          onChange={handleChange}
          className="rounded-lg border p-3"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-emerald-800 p-3 text-white hover:bg-emerald-700"
          >
            Axtar
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border p-3 hover:bg-gray-50"
          >
            Sıfırla
          </button>
        </div>
      </form>

      {isLoading && <p>Yüklənir...</p>}
      {isError && <p className="text-red-500">Məlumatlar yüklənmədi</p>}

      {teachers && teachers.length === 0 && (
        <p className="text-gray-600">Bu şərtlərə uyğun müəllim tapılmadı.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teachers?.map((t) => (
          <div key={t._id} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <div className="mb-3 flex items-center gap-3">
              <Avatar name={t.name} photo={t.photo} size={56} />
              <div>
                <h3 className="text-lg font-semibold text-emerald-900">
                  <Link to={`/teachers/${t._id}`} className="hover:underline">
                    {t.name}
                  </Link>
                </h3>
                <p className="text-emerald-700">{t.subject}</p>
              </div>
            </div>

            <ul className="space-y-1 text-sm text-gray-700">
              <li>🎓 {t.university} ({t.degree})</li>
              <li>⏱ Təcrübə: {t.experience}</li>
              <li>📍 {t.city} · {t.lessonFormat}</li>
            </ul>

            <p className="mt-4 text-xl font-bold text-emerald-900">{t.price} AZN</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teachers;