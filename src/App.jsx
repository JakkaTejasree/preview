import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import JobListPage from "./pages/JobListPage";
import JobDetailPage from "./pages/JobDetailPage";
import ApplyPage from "./pages/ApplyPage";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import "./App.css";

function App() {

  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    alert("Logged Out Successfully");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="app-container">

      {/* Header */}
      <header className="app-header">
        <h1>Job Portal</h1>

        {/* Navigation */}
        <nav>
          <Link to="/">Home</Link>{" | "}

          {!isLoggedIn && (
            <>
              <Link to="/signin">Sign In</Link>{" | "}
              <Link to="/signup">Sign Up</Link>
            </>
          )}

          {isLoggedIn && (
            <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
              Logout
            </button>
          )}
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<JobListPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />

          {/* Protected Route */}
          <Route
            path="/apply/:id"
            element={isLoggedIn ? <ApplyPage /> : <Navigate to="/signin" />}
          />

          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;