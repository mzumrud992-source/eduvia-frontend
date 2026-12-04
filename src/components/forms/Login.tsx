import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { useLoginMutation } from "../../store/api";
import { setCredentials } from "../../store/authSlice";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../../store/store";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials(res));
      navigate("/");
    } catch (err) {
      const message = (err as { data?: { message?: string } }).data?.message;
      setError(message ?? "Xəta baş verdi");
    }
  };
  const user = useSelector((s: RootState) => s.auth.user);
  if (user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-[#F8FAF5] flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-emerald-900">DərsTap</CardTitle>
          <CardDescription>Hesabına daxil ol</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="E-poçt"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border p-3"
            />
            <input
              type="password"
              placeholder="Şifrə"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border p-3"
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-emerald-800 p-3 text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {isLoading ? "Gözləyin..." : "Daxil ol"}
            </button>
            <p className="text-sm">
              Hesabın yoxdur?{" "}
              <Link to="/register" className="text-emerald-800 underline">
                Qeydiyyatdan keç
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
