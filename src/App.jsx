import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Birthday from "./pages/Birthday";
import Gifts from "./pages/Gifts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/birthday" element={<Birthday />} />
      <Route path="/gifts" element={<Gifts />} />
    </Routes>
  );
}

export default App;