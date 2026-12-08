import { useState } from "react";
import {
  useApproveTeacherMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
  useUnapproveTeacherMutation,
} from "../store/api";
import type { Role } from "../types";

const roleLabels: Record<Role, string> = {
  student: "Şagird",
  teacher: "Müəllim",
  admin: "Admin",
};

function Admin() {
  const { data: users, isLoading, isError } = useGetUsersQuery();
  const [approveTeacher] = useApproveTeacherMutation();
  const [unapproveTeacher] = useUnapproveTeacherMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | Role>("all");
  const [onlyPending, setOnlyPending] = useState(false);
  const [message, setMessage] = useState("");

  const getError = (err: unknown) =>
    (err as { data?: { message?: string } }).data?.message ?? "Xəta baş verdi";

  const run = async (action: () => Promise<unknown>) => {
    setMessage("");
    try {
      await action();
    } catch (err) {
      setMessage(getError(err));
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (!window.confirm(`${name} silinsin?`)) return;
    run(() => deleteUser(id).unwrap());
  };

  const all = users ?? [];
  const total = all.length;
  const students = all.filter((u) => u.role === "student").length;
  const teachers = all.filter((u) => u.role === "teacher").length;
  const pending = all.filter((u) => u.role === "teacher" && !u.approved).length;

  const query = search.trim().toLowerCase();
  const filtered = all.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (onlyPending && !(u.role === "teacher" && !u.approved)) return false;
    if (
      query &&
      !u.name.toLowerCase().includes(query) &&
      !u.email.toLowerCase().includes(query)
    )
      return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h2 className="mb-6 text-2xl font-bold text-emerald-900">Admin paneli</h2>

      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        {[
          ["Ümumi", total],
          ["Şagird", students],
          ["Müəllim", teachers],
          ["Təsdiq gözləyən", pending],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <p className="text-sm text-gray-600">{label}</p>
            <p className="text-2xl font-bold text-emerald-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ad və ya e-poçt üzrə axtar"
          className="min-w-[220px] flex-1 rounded-lg border bg-white p-3"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as "all" | Role)}
          className="rounded-lg border bg-white p-3"
        >
          <option value="all">Bütün rollar</option>
          <option value="student">Şagird</option>
          <option value="teacher">Müəllim</option>
          <option value="admin">Admin</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyPending}
            onChange={(e) => setOnlyPending(e.target.checked)}
          />
          Yalnız təsdiq gözləyənlər
        </label>
      </div>

      {isLoading && <p>Yüklənir...</p>}
      {isError && <p className="text-red-500">Məlumatlar yüklənmədi</p>}
      {message && <p className="mb-4 text-sm text-red-500">{message}</p>}

      {users && (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Ad</th>
                <th className="p-3">E-poçt</th>
                <th className="p-3">Telefon</th>
                <th className="p-3">Rol</th>
                <th className="p-3">Fənn</th>
                <th className="p-3">Status</th>
                <th className="p-3">Tarix</th>
                <th className="p-3">Əməliyyat</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-4 text-center text-gray-600">
                    Uyğun istifadəçi tapılmadı
                  </td>
                </tr>
              )}
              {filtered.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.phone}</td>
                  <td className="p-3">{roleLabels[u.role]}</td>
                  <td className="p-3">{u.subject ?? "-"}</td>
                  <td className="p-3">
                    {u.role === "teacher" ? (
                      u.approved ? (
                        <span className="text-emerald-700">Təsdiqlənib</span>
                      ) : (
                        <span className="text-amber-600">Gözləyir</span>
                      )
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="p-3">
                    {new Date(u.createdAt).toLocaleDateString("az-AZ")}
                  </td>
                  <td className="flex gap-2 p-3">
                    {u.role === "teacher" && !u.approved && (
                      <button
                        onClick={() => run(() => approveTeacher(u._id).unwrap())}
                        className="rounded-lg bg-emerald-800 px-3 py-1 text-white hover:bg-emerald-700"
                      >
                        Təsdiq et
                      </button>
                    )}
                    {u.role === "teacher" && u.approved && (
                      <button
                        onClick={() => run(() => unapproveTeacher(u._id).unwrap())}
                        className="rounded-lg border border-amber-400 px-3 py-1 text-amber-700 hover:bg-amber-50"
                      >
                        Təsdiqi ləğv et
                      </button>
                    )}
                    {u.role !== "admin" && (
                      <button
                        onClick={() => handleDelete(u._id, u.name)}
                        className="rounded-lg border border-red-300 px-3 py-1 text-red-600 hover:bg-red-50"
                      >
                        Sil
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;