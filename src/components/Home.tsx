import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { useGetTeachersQuery } from "../store/api";
import Avatar from "./Avatar";

const steps = [
  { title: "Axtar", text: "Fənn, şəhər və qiymətə görə müəllimləri süz." },
  { title: "Müqayisə et", text: "Müəllimin təhsili, təcrübəsi və dərs formatı ilə tanış ol." },
  { title: "Seç", text: "Sənə ən uyğun müəllimi seç." },
];

function Home() {
  const user = useSelector((s: RootState) => s.auth.user);
  const { data: teachers } = useGetTeachersQuery();
  const featured = teachers?.slice(0, 3) ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-6 py-8">
      <section className="rounded-2xl bg-emerald-900 px-6 py-14 text-center text-white sm:px-12">
        <h2 className="text-3xl font-bold sm:text-4xl">Sənə uyğun müəllimi tap</h2>
        <p className="mx-auto mt-4 max-w-xl text-emerald-100">
          ŞƏBƏKƏ TƏHSİL şagirdləri və müəllimləri bir araya gətirir. Fənni, şəhəri və qiyməti seç,
          sənə uyğun müəllimi gör.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/teachers"
            className="rounded-lg bg-white px-6 py-3 font-medium text-emerald-900 hover:bg-emerald-50"
          >
            Müəllim axtar
          </Link>
          {!user && (
            <Link
              to="/register"
              className="rounded-lg border border-white/60 px-6 py-3 font-medium text-white hover:bg-white/10"
            >
              Qeydiyyatdan keç
            </Link>
          )}
        </div>
      </section>

      <section>
        <h3 className="mb-6 text-center text-2xl font-bold text-emerald-900">Necə işləyir?</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800">
                {i + 1}
              </div>
              <h4 className="mb-1 font-semibold text-emerald-900">{s.title}</h4>
              <p className="text-sm text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-emerald-900">Uyğun qiymətli müəllimlər</h3>
            <Link to="/teachers" className="text-emerald-800 underline">
              Hamısına bax
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {featured.map((t) => (
              <div key={t._id} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="mb-3 flex items-center gap-3">
                  <Avatar name={t.name} photo={t.photo} size={48} />
                  <div>
                    <Link
                      to={`/teachers/${t._id}`}
                      className="font-semibold text-emerald-900 hover:underline"
                    >
                      {t.name}
                    </Link>
                    <p className="text-sm text-emerald-700">{t.subject}</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-emerald-900">{t.price} AZN</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {!user && (
        <section className="rounded-2xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-100">
          <h3 className="mb-2 text-xl font-bold text-emerald-900">Müəllimsən?</h3>
          <p className="mx-auto mb-4 max-w-md text-sm text-gray-700">
            Qeydiyyatdan keç və profilini yarat. Profilin admin təsdiqindən sonra müəllimlər
            siyahısında görünür.
          </p>
          <Link
            to="/register"
            className="inline-block rounded-lg bg-emerald-800 px-6 py-3 text-white hover:bg-emerald-700"
          >
            Müəllim kimi qeydiyyat
          </Link>
        </section>
      )}
    </div>
  );
}

export default Home;