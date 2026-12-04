import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../store/api";
import { setCredentials } from "../../store/authSlice";
import { resizeImage } from "../../lib/image";

const initialData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  university: "",
  degree: "",
  experience: "",
  price: "",
  city: "",
  lessonFormat: "",
  password: "",
};

type FormData = typeof initialData;
type Errors = Partial<Record<keyof FormData, string>>;

const fields: { name: keyof FormData; placeholder: string; type?: string }[] = [
  { name: "name", placeholder: "Ad və soyad" },
  { name: "email", placeholder: "E-poçt", type: "email" },
  { name: "phone", placeholder: "+994501234567" },
  { name: "subject", placeholder: "Tədris etdiyiniz fənn" },
  { name: "university", placeholder: "Universitet" },
  { name: "degree", placeholder: "Təhsil dərəcəsi (Bakalavr, Magistr...)" },
  { name: "experience", placeholder: "İş təcrübəsi (məsələn, 3 il)" },
  { name: "price", placeholder: "Dərs qiyməti (AZN)", type: "number" },
  { name: "city", placeholder: "Şəhər" },
  { name: "password", placeholder: "Şifrə", type: "password" },
];

function validate(data: FormData): Errors {
  const e: Errors = {};

  if (!data.name.trim()) e.name = "Ad və soyad tələb olunur";

  if (!data.email.trim()) e.email = "E-poçt tələb olunur";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    e.email = "Düzgün e-poçt ünvanı daxil edin";

  if (!data.phone.trim()) e.phone = "Telefon nömrəsi tələb olunur";
  else if (!/^\+994\d{9}$/.test(data.phone)) e.phone = "Nömrəni +994 ilə düzgün daxil edin";

  if (!data.subject.trim()) e.subject = "Fənn tələb olunur";
  if (!data.university.trim()) e.university = "Universitet tələb olunur";
  if (!data.degree.trim()) e.degree = "Təhsil dərəcəsi tələb olunur";
  if (!data.experience.trim()) e.experience = "İş təcrübəsi tələb olunur";

  if (!data.price.trim()) e.price = "Dərs qiyməti tələb olunur";
  else if (!Number.isFinite(Number(data.price)) || Number(data.price) <= 0)
    e.price = "Qiymət müsbət rəqəm olmalıdır";

  if (!data.city.trim()) e.city = "Şəhər tələb olunur";
  if (!data.lessonFormat) e.lessonFormat = "Dərs formatını seçin";

  if (!data.password) e.password = "Şifrə tələb olunur";
  else if (data.password.length < 8) e.password = "Şifrə minimum 8 simvol olmalıdır";

  return e;
}

function TeacherForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");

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

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError("");
    try {
      setPhoto(await resizeImage(file));
    } catch (err) {
      setPhoto("");
      setPhotoError((err as Error).message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validate(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await register({
        role: "teacher",
        ...formData,
        price: Number(formData.price),
        photo: photo || undefined,
      }).unwrap();
      dispatch(setCredentials(res));
      navigate("/");
    } catch (err) {
      const message = (err as { data?: { message?: string } }).data?.message;
      setServerError(message ?? "Server ilə əlaqə qurulmadı");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md p-6">
      <h2 className="mb-6 text-2xl font-bold text-emerald-900">Müəllim qeydiyyatı</h2>

      <div className="space-y-4">
        {fields.slice(0, 9).map((f) => (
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
            name="lessonFormat"
            value={formData.lessonFormat}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">Dərs formatı</option>
            <option value="Onlayn">Onlayn</option>
            <option value="Əyani">Əyani</option>
            <option value="Onlayn və əyani">Onlayn və əyani</option>
          </select>
          {errors.lessonFormat && (
            <p className="text-sm text-red-500">{errors.lessonFormat}</p>
          )}
        </div>

        {fields.slice(9).map((f) => (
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
          <label className="mb-1 block text-sm text-gray-600">Şəkil (istəyə bağlı)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            className="w-full rounded-lg border p-3"
          />
          {photo && (
            <img
              src={photo}
              alt="Önizləmə"
              className="mt-2 h-20 w-20 rounded-full object-cover"
            />
          )}
          {photoError && <p className="text-sm text-red-500">{photoError}</p>}
        </div>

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

export default TeacherForm;