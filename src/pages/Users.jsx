import { useEffect, useState } from "react"
import { getAllUsers, deleteUser } from "../services/userService"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

import UsersTable from "../components/UsersTable"

export default function Users() {
  const [users, setUsers] = useState([])

  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    const data = await getAllUsers()
    setUsers(data)
  }

  const handleView = (id) => {
    navigate(`/users/${id}`)
  }

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Eliminar usuario?",
      showCancelButton: true
    })

    if (confirm.isConfirmed) {
      await deleteUser(id)

      Swal.fire("Usuario eliminado")

      fetchUsers()
    }
  }

  return (
    <section className="page-card page-card--wide">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Listado general</p>
          <h2>Usuarios</h2>
        </div>

        <button onClick={() => navigate("/create-user")}>Crear usuario</button>
      </div>

      <UsersTable
        users={users}
        onView={handleView}
        onDelete={handleDelete}
      />
    </section>
  )
}
