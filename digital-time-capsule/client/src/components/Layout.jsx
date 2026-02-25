import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children, darkMode, setDarkMode }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-300 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <Link to="/" className="font-bold">DigitalTimeCapsule</Link>
          <div className="flex items-center gap-3 text-sm">
            {user && (
              <>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/capsules/new">New Capsule</NavLink>
                <NavLink to="/messages">Future Messages</NavLink>
              </>
            )}
            <button className="rounded border px-3 py-1" onClick={() => setDarkMode((v) => !v)}>{darkMode ? 'Light' : 'Dark'}</button>
            {user ? (
              <button className="rounded bg-rose-600 px-3 py-1 text-white" onClick={logout}>Logout</button>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </div>
  );
};

export default Layout;
