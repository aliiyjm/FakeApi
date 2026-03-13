import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getUserById } from "../services/userService"

export default function UserDetail() {
  const { id } = useParams()

  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUserById(id)
      setUser(data)
    }

    fetchUser()
  }, [id])

  if (!user) return <p className="status-text">Cargando...</p>

  return (
    <section className="page-card detail-card">
      <h2>Detalle de usuario</h2>

      <div className="detail-grid">
        <p><strong>Nombre:</strong> {user.name.firstname} {user.name.lastname}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Telefono:</strong> {user.phone}</p>
      </div>
    </section>
  )
}
