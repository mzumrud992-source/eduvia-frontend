import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/forms/Login";
import Register from "./components/forms/Register";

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
      </Routes>
    </>
  );
}

export default App;