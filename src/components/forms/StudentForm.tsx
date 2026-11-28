import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../store/api";
import { setCredentials } from "../../store/authSlice";

const initialData = {
  name: "",
  email: "",
  phone: "",
  school: "",
  grade: "",
  parentName: "",
  parentPhone: "",
  password: "",
};

type FormData = typeof initialData;
type Errors = Partial<Record<keyof FormData, string>>;

const fields: { name: keyof FormData; placeholder: string; type?: string }[] = [
  { name: "name", placeholder: "Ad və soyad" },
  { name: "email", placeholder: "E-poçt", type: "email" },
  { name: "phone", placeholder: "+994501234567" },
  { name: "school", placeholder: "Məktəb" },
  { name: "parentName", placeholder: "Valideynin adı və soyadı" },
  { name: "parentPhone", placeholder: "Valideynin telefonu: +994501234567" },
  { name: "password", placeholder: "Şifrə", type: "password" },
];

const phoneRegex = /^\+994\d{9}$/;

function validate(data: FormData): Errors {
  const e: Errors = {};

  if (!data.name.trim()) e.name = "Ad və soyad tələb olunur";

  if (!data.email.trim()) e.email = "E-poçt tələb olunur";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    e.email = "Düzgün e-poçt ünvanı daxil edin";

  if (!data.phone.trim()) e.phone = "Telefon nömrəsi tələb olunur";
  else if (!phoneRegex.test(data.phone)) e.phone = "Nömrəni +994 ilə düzgün daxil edin";

  if (!data.school.trim()) e.school = "Məktəb adı tələb olunur";
  if (!data.grade) e.grade = "Sinif seçin";
  if (!data.parentName.trim()) e.parentName = "Valideynin adı tələb olunur";

  if (!data.parentPhone.trim()) e.parentPhone = "Valideynin telefon nömrəsi tələb olunur";
  else if (!phoneRegex.test(data.parentPhone))
    e.parentPhone = "Nömrəni +994 ilə düzgün daxil edin";

  if (!data.password) e.password = "Şifrə tələb olunur";
  else if (data.password.length < 8) e.password = "Şifrə minimum 8 simvol olmalıdır";

  return e;
}

function StudentForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  const [register, { isLoading }] = useRegisterMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validate(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await register({ role: "student", ...formData }).unwrap();
      dispatch(setCredentials(res));
      navigate("/");
    } catch (err) {
      const message = (err as { data?: { message?: string } }).data?.message;
      setServerError(message ?? "Server ilə əlaqə qurulmadı");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md p-6">
      <h2 className="mb-6 text-2xl font-bold text-emerald-900">Şagird qeydiyyatı</h2>

      <div className="space-y-4">
        {fields.slice(0, 4).map((f) => (
          <div key={f.name}>
            <input
              name={f.name}
              type={f.type ?? "text"}
              placeholder={f.placeholder}
              value={formData[f.name]}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
            {errors[f.name] && <p className="text-sm text-red-500">{errors[f.name]}</p>}
          </div>
        ))}

        <div>
          <select
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">Sinif seçin</option>
            {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
              <option key={g} value={String(g)}>
                {g}-ci sinif
              </option>
            ))}
          </select>
          {errors.grade && <p className="text-sm text-red-500">{errors.grade}</p>}
        </div>

        {fields.slice(4).map((f) => (
          <div key={f.name}>
            <input
              name={f.name}
              type={f.type ?? "text"}
              placeholder={f.placeholder}
              value={formData[f.name]}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
            {errors[f.name] && <p className="text-sm text-red-500">{errors[f.name]}</p>}
          </div>
        ))}

        {serverError && <p className="text-sm text-red-500">{serverError}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-emerald-800 p-3 text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {isLoading ? "Gözləyin..." : "Qeydiyyatdan keç"}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;