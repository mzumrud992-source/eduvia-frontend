import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./Header.css";
import type { RootState } from "../store/store";
import { logout } from "../store/authSlice";

function Header() {
  const user = useSelector((s: RootState) => s.auth.user);
  const dispatch = useDispatch();

  return (
    <header>
      <h1>DərsTap</h1>
      <nav>
        <Link to="/">Ana səhifə</Link>
        <Link to="/teachers">Müəllimlər</Link>
        {user && <span className="text-emerald-900">{user.name}</span>}
        {user?.role === "admin" && <Link to="/admin">Admin paneli</Link>}
        {user ? (
          <Link to="/" onClick={() => dispatch(logout())}>
            Çıxış
          </Link>
        ) : (
          <>
            <Link to="/register">Qeydiyyat</Link>
            <Link to="/login">Daxil ol</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
