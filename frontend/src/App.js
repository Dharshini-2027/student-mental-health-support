import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Landing from "./pages/Home";
import Login from "./pages/Login";
import PhqTest from "./pages/Phq-9";
import Chatbot from "./pages/Chatbot";
import StressTest from "./pages/Stresstest";
import Appointment from "./pages/Appointment";
import Spotify from "./pages/Spotify";
import "./App.css";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/login", label: "Login" },
  { to: "/phq-test", label: "PHQ-9 Test" },
  { to: "/chatbot", label: "Chatbot" },
  { to: "/stress-test", label: "Stress Test" },
  { to: "/appointment", label: "Appointment" },
  { to: "/spotify", label: "Ambient Music" },
];

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="site-header">
          <NavLink to="/" className="brand" aria-label="Mental Care Path home">
            <span className="brand-mark">✦</span>
            <span>Mental Care <strong>Path</strong></span>
          </NavLink>
          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/phq-test" element={<PhqTest />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/stress-test" element={<StressTest />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/spotify" element={<Spotify />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
