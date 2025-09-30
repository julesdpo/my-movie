import { NavLink } from "react-router-dom"

const linkBase =
  "px-4 py-2 rounded-xl transition hover:bg-gray-100"
const active =
  "bg-gray-900 text-white hover:bg-gray-900"

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${linkBase} ${isActive ? active : ""}`}
        >
          Home
        </NavLink>
        <NavLink
          to="/fav"
          className={({ isActive }) => `${linkBase} ${isActive ? active : ""}`}
        >
          Fav
        </NavLink>
      </nav>
    </header>
  )
}
