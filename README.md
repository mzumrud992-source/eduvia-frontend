# ŞəbəkəTəhsil

Şəbəkə Təhsil şagirdlərin uyğun qiymətə müəllim tapmasına və müəllimlərin şagirdlərə görünməsinə kömək edən veb platformadır. Layihə diplom işi kimi hazırlanıb.

## Əsas funksionallıqlar

- Qeydiyyat və giriş (şagird və müəllim üçün ayrı formalar, JWT ilə)
- Üç rol: **şagird**, **müəllim**, **admin**
- Müəllimlər siyahısı: fənn, şəhər və maksimum qiymətə görə axtarış
- Müəllim profil səhifəsi və müəllimin öz şəklini yükləməsi
- Admin paneli: istifadəçilərin siyahısı, müəllimin təsdiqi, istifadəçinin silinməsi
- Admin səlahiyyətləri həm frontend-də, həm backend-də (rol yoxlaması ilə) qorunur

## Texnologiyalar

React, TypeScript, Tailwind CSS, shadcn/ui, Redux Toolkit, RTK Query, React Router, Vite

## Linklər

- Sayt (Vercel): https://eduvia-frontend-nu.vercel.app
- Backend (Render): https://eduvia-backend-ckon.onrender.com
- Frontend repo: https://github.com/mzumrud992-source/eduvia-frontend
- Backend repo: https://github.com/mzumrud992-source/eduvia-backend

Qeyd: backend ödənişsiz planda işləyir, uzun müddət sorğu olmayanda yatır. İlk açılış 30-60 saniyə çəkə bilər.

Admin hesabının giriş məlumatları təhvil materiallarında ayrıca təqdim olunur.

## Lokal işə salmaq

```bash
npm install
npm run dev
```

Layihənin kökündə `.env` faylı yaradın:

```
VITE_API_URL=http://localhost:5000/api
```

Backend ayrı repo-dadır (`eduvia-backend`) və lokal olaraq `http://localhost:5000` ünvanında işləməlidir.

## Quruluş

```
src/
  components/   səhifələr və komponentlər (Home, Teachers, Admin, ...)
  components/forms/   Login, Register, StudentForm, TeacherForm
  store/        Redux store, auth slice, RTK Query API
  lib/          köməkçi funksiyalar (şəkil kiçildilməsi)
```