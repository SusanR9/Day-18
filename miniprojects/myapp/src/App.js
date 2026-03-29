import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import User from "./User";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10 }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/user/1">User 1</Link> |{" "}
        <Link to="/user/2">User 2</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;