// src/App.jsx
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation, 
  Navigate 
} from "react-router-dom";

import Navbar from "./components/Navbar";

// PAGES
import LoginRegister from "./pages/LoginRegister";
import AdsList from "./pages/AdsList"; 
import AdDetails from "./pages/AdDetails";
import Publish from "./pages/Publish";
import MyAds from "./pages/MyAds";
import Profile from "./pages/Profile";
import HomeAds from "./pages/HomeAds";

// Composant layout
function MainLayout() {
  const isLogged = !!localStorage.getItem("token");
  const location = useLocation();

  const shouldShowNavbar = location.pathname !== "/login";

  return (
    <>
      {shouldShowNavbar && <Navbar />}

      <Routes>
        {/* 🔥 Redirection automatique au démarrage */}
        <Route path="*" element={<Navigate to={isLogged ? "/" : "/login"} />} />

        {/* PAGE LOGIN */}
        <Route path="/login" element={<LoginRegister />} />

        {/* PAGE D'ACCUEIL */}
        <Route path="/" element={isLogged ? <HomeAds /> : <Navigate to="/login" />} />

        {/* DETAILS */}
        <Route path="/ads/:id" element={isLogged ? <AdDetails /> : <Navigate to="/login" />} />

        {/* PAGES PROTÉGÉES */}
        <Route 
          path="/publish" 
          element={isLogged ? <Publish /> : <Navigate to="/login" />} 
        />

        <Route 
          path="/my-ads" 
          element={isLogged ? <MyAds /> : <Navigate to="/login" />} 
        />

        <Route 
          path="/profile" 
          element={isLogged ? <Profile /> : <Navigate to="/login" />} 
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

export default App;
