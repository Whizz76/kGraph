import HomePage from "./pages/homePage/homePage";
import NewProject from "./pages/newProject/newProject";
import GraphPage from "./pages/graphPage/graphPage";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/newProject" element={<NewProject />} />
          <Route path="/graphPage" element={<GraphPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
