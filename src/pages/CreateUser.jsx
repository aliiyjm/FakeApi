import { useState } from "react"
import { createUser } from "../services/userService"
import Swal from "sweetalert2"

export default function CreateUser() {
  const [email, setEmail] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.includes("@")) {
      Swal.fire({
        icon: "error",
        title: "Email invalido"
      })

      return
    }

    await createUser({
      email,
      username: "newuser",
      password: "123456",
      name: {
        firstname: "Nuevo",
        lastname: "Usuario"
      },
      address: {
        city: "CDMX",
        street: "Fake Street",
        number: 3,
        zipcode: "12345",
        geolocation: {
          lat: "0",
          long: "0"
        }
      },
      phone: "123456789"
    })

    Swal.fire("Usuario creado")
  }

  return (
    <section className="auth-layout">
      <form className="page-card form-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Nuevo registro</p>
        <h2>Crear usuario</h2>
        <p className="form-copy">Por ahora solo necesitas el correo para crear un usuario de ejemplo.</p>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Crear</button>
      </form>
    </section>
  )
}
