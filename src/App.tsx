import { Link, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Login from "./components/forms/Login";
import Register from "./components/forms/Register";
import Teachers from "./components/Teachers";
import TeacherProfile from "./components/TeacherProfile";
import MyProfile from "./components/MyProfile";
import Admin from "./components/Admin";
import AdminRoute from "./components/AdminRoute";

function NotFound() {
  return (
    <div className="p-6 text-center">
      <p className="mb-4 text-lg">Səhifə tapılmadı</p>
      <Link to="/" className="text-emerald-800 underline">
        Ana səhifəyə qayıt
      </Link>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAF5]">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/teachers/:id" element={<TeacherProfile />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="py-8 text-center text-sm text-gray-500">© 2026 ŞəbəkəTəhsil</footer>
    </div>
  );
}

export default App;