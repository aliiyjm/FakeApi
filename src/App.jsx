import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Users from "./pages/Users"
import UserDetail from "./pages/UserDetail"
import CreateUser from "./pages/CreateUser"

import ProtectedRoutes from "./routes/ProtectedRoutes"
import Navbar from "./components/Navbar"

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="page-shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/users"
              element={
                <ProtectedRoutes>
                  <Users />
                </ProtectedRoutes>
              }
            />

            <Route
              path="/users/:id"
              element={
                <ProtectedRoutes>
                  <UserDetail />
                </ProtectedRoutes>
              }
            />

            <Route
              path="/create-user"
              element={
                <ProtectedRoutes>
                  <CreateUser />
                </ProtectedRoutes>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
