import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { login } from "../services/authService"
import { AuthContext } from "../context/AuthContext"
import Swal from "sweetalert2"

export default function Login() {
  const { loginUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!username || !password) {
      Swal.fire({
        icon: "error",
        title: "Todos los campos son obligatorios"
      })

      return
    }

    try {
      const data = await login(username, password)

      loginUser(data.token)

      Swal.fire("Login correcto")

      navigate("/users")
    } catch {
      Swal.fire({
        icon: "error",
        title: "Credenciales incorrectas"
      })
    }
  }

  return (
    <section className="auth-layout">
      <form className="page-card form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Acceso al sistema</p>
        <h2>Login</h2>
        <p className="form-copy">Ingresa tus credenciales para administrar los usuarios.</p>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Ingresar</button>
      </form>
    </section>
  )
}
