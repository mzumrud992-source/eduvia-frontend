import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { useGetTeacherContactQuery, useGetTeacherQuery } from "../store/api";
import Avatar from "./Avatar";

function TeacherProfile() {
  const { id } = useParams<{ id: string }>();
  const user = useSelector((s: RootState) => s.auth.user);
  const canSeeContact = user?.role === "student" || user?.role === "admin";

  const { data: teacher, isLoading, isError } = useGetTeacherQuery(id ?? "", {
    skip: !id,
  });
  const { data: contact, isError: contactError } = useGetTeacherContactQuery(id ?? "", {
    skip: !id || !canSeeContact,
  });

  if (isLoading) return <p className="p-6">Yüklənir...</p>;

  if (isError || !teacher) {
    return (
      <div className="p-6">
        <p className="mb-4 text-red-500">Müəllim tapılmadı</p>
        <Link to="/teachers" className="text-emerald-800 underline">
          Müəllimlərə qayıt
        </Link>
      </div>
    );
  }

  const rows = [
    ["Fənn", teacher.subject],
    ["Universitet", teacher.university],
    ["Təhsil dərəcəsi", teacher.degree],
    ["İş təcrübəsi", teacher.experience],
    ["Şəhər", teacher.city],
    ["Dərs formatı", teacher.lessonFormat],
  ];

  let contactBlock;
  if (canSeeContact && contact) {
    contactBlock = (
      <div className="space-y-1 text-sm">
        <p>
          📞{" "}
          <a href={`tel:${contact.phone}`} className="text-emerald-800 underline">
            {contact.phone}
          </a>
        </p>
        <p>
          ✉️{" "}
          <a href={`mailto:${contact.email}`} className="text-emerald-800 underline">
            {contact.email}
          </a>
        </p>
      </div>
    );
  } else if (canSeeContact && contactError) {
    contactBlock = <p className="text-sm text-red-500">Əlaqə məlumatı yüklənmədi</p>;
  } else if (canSeeContact) {
    contactBlock = <p className="text-sm text-gray-600">Yüklənir...</p>;
  } else if (user) {
    contactBlock = (
      <p className="text-sm text-gray-600">Əlaqə məlumatı yalnız şagirdlər üçün görünür.</p>
    );
  } else {
    contactBlock = (
      <p className="text-sm text-gray-700">
        Əlaqə məlumatını görmək üçün{" "}
        <Link to="/login" className="text-emerald-800 underline">
          daxil ol
        </Link>{" "}
        və ya{" "}
        <Link to="/register" className="text-emerald-800 underline">
          qeydiyyatdan keç
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <Link to="/teachers" className="mb-4 inline-block text-emerald-800 underline">
        ← Müəllimlərə qayıt
      </Link>

      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <div className="mb-6 flex items-center gap-4">
          <Avatar name={teacher.name} photo={teacher.photo} size={96} />
          <div>
            <h2 className="text-2xl font-bold text-emerald-900">{teacher.name}</h2>
            <p className="text-emerald-700">{teacher.subject} müəllimi</p>
          </div>
        </div>

        <dl className="space-y-3">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between border-b pb-2">
              <dt className="text-gray-600">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-3xl font-bold text-emerald-900">
          {teacher.price} AZN
          <span className="ml-1 text-base font-normal text-gray-600">/ dərs</span>
        </p>

        <div className="mt-6 rounded-lg bg-emerald-50 p-4">
          <h3 className="mb-2 font-semibold text-emerald-900">Əlaqə</h3>
          {contactBlock}
        </div>
      </div>
    </div>
  );
}

export default TeacherProfile;