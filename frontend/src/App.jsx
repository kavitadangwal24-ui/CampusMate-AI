
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Mentor from "./pages/Mentor";
import Coding from "./pages/Coding";
import Aptitude from "./pages/Aptitude";
import Notes from "./pages/Notes";
import Interview from "./pages/Interview";
import Roadmap from "./pages/Roadmap";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mentor" element={<Mentor />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/aptitude" element={<Aptitude />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
