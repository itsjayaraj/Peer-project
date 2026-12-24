import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/Signup";
import ProjectFeed from "./pages/Projectfeed";
import ProjectDetails from "./pages/Projectdetails";
import CreateProject from "./pages/CreateProject";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path="/projectfeed" element={<ProjectFeed />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
     <Route path="/create-project" element={<CreateProject />} />
    </Routes>
  );
}

export default App;
