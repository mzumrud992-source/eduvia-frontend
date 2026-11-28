import { useState } from "react";
import {
  useApproveTeacherMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
} from "../store/api";

const roleLabels = { student: "Şagird", teacher: "Müəllim", admin: "Admin" };

function Admin() {
  const { data: users, isLoading, isError } = useGetUsersQuery();
  const [approveTeacher] = useApproveTeacherMutation();
  const [deleteUser] = useDeleteUserMutation();
  const [message, setMessage] = useState("");

  const getError = (err: unknown) =>
    (err as { data?: { message?: string } }).data?.message ?? "Xəta baş verdi";

  const handleApprove = async (id: string) => {
    setMessage("");
    try {
      await approveTeacher(id).unwrap();
    } catch (err) {
      setMessage(getError(err));
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`${name} silinsin?`)) return;
    setMessage("");
    try {
      await deleteUser(id).unwrap();
    } catch (err) {
      setMessage(getError(err));
    }
  };

  const total = users?.length ?? 0;
  const students = users?.filter((u) => u.role === "student").length ?? 0;
  const teachers = users?.filter((u) => u.role === "teacher").length ?? 0;
  const pending = users?.filter((u) => u.role === "teacher" && !u.approved).length ?? 0;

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
                <th className="p-3">Status</th>
                <th className="p-3">Əməliyyat</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.phone}</td>
                  <td className="p-3">{roleLabels[u.role]}</td>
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
                  <td className="flex gap-2 p-3">
                    {u.role === "teacher" && !u.approved && (
                      <button
                        onClick={() => handleApprove(u._id)}
                        className="rounded-lg bg-emerald-800 px-3 py-1 text-white hover:bg-emerald-700"
                      >
                        Təsdiq et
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