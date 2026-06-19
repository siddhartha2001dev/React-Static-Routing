import { BrowserRouter, Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Login from "./components/Login"
import Register from "./components/Register"

const App = () => {
  return (

    <div>
      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

        </Routes>

      </BrowserRouter>
    </div>

  )
}

export default App