export default function UsersTable({ users, onView, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                {user.name.firstname} {user.name.lastname}
              </td>
              <td>{user.email}</td>
              <td className="table-actions">
                <button onClick={() => onView(user.id)}>Ver</button>
                <button className="button-secondary" onClick={() => onDelete(user.id)}>
                  Borrar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
