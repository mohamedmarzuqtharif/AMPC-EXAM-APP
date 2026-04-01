import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/test", label: "Test" },
  { to: "/result", label: "Result" },
  { to: "/review", label: "Review" },
  { to: "/history", label: "History" }
];

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <div className="min-h-screen">
        <header className="border-b border-[var(--border)] bg-[var(--card)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 font-bold text-white shadow-panel">
                AMPC
              </div>
              <div>
                <p className="text-lg font-semibold">AMPC Pro</p>
                <p className="text-sm text-slate-500">smart practice platform</p>
              </div>
            </Link>
            <div className="flex items-center gap-3">
              <nav className="hidden gap-2 md:flex">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `rounded-full px-4 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-brand-600 text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
