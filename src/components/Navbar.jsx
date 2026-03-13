import { Link } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Navbar() {
  const { logout, token } = useContext(AuthContext)

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <Link to="/">Fake Store</Link>
      </div>

      <div className="navbar__links">
        <Link to="/">Inicio</Link>
        {token && <Link to="/users">Usuarios</Link>}
        {!token && <Link to="/login">Login</Link>}
        {token && <button onClick={logout}>Cerrar sesión</button>}
      </div>
    </nav>
  )
}
