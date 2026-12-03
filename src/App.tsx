import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/forms/Login";
import Register from "./components/forms/Register";
import Teachers from "./components/Teachers";
import Admin from "./components/Admin";
import AdminRoute from "./components/AdminRoute";
import TeacherProfile from "./components/TeacherProfile";

function Home() {
  return <div className="p-6">Ana səhifə</div>;
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/teachers/:id" element={<TeacherProfile />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
