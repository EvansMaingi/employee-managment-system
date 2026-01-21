import {BrowserRouter, Routes, Route} from "react-router-dom";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import { Navigate } from "react-router-dom";
function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/admin-dashboard"/>}></Route>
      <Route path="/Login" element={<Login />}></Route>
      <Route path="/admin-dashboard" element={<AdminDashboard />}></Route>

    
    </Routes>
    </BrowserRouter>
  )
}

export default App