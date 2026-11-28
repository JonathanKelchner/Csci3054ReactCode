import { useCallback, useEffect, useState } from "react";
import { useOutletContext, Link, Navigate, Outlet, Route, Routes, useLocation, useNavigate, } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "./firebase.js";
import { useAuth } from "./AuthContext.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import StaticPage from "./pages/StaticPage.jsx";
import TwoStep from "./pages/TwoStep.jsx";
import Contact from "./pages/Contact.jsx";
import Credits from "./pages/Credits.jsx";

// function that protects the pages that only a signed in user can see
function ProtectedRoute() {
  const { user, loading } = useAuth();
  const outletContext = useOutletContext();

  if (loading) {
    return <p>Checking sign-in status…</p>;
  }

  // show the page to signed in users and if they're not signed in then redirect them to the login page
  return user ? <Outlet context={outletContext} /> : <Navigate to="10/index.html/login" replace />;
}

// includes the header and footer that all the pages share
function SiteLayout() {
  const { pathname } = useLocation();
  const [pageTitle, setPageTitle] = useState("Sumo!");
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const routeTitles = {
    "10/index.html": "Sumo!",
    "10/index.html/static": "Sumo 101",
    "10/index.html/twostep": "In-Depth Sumo Topics",
    "10/index.html/contact": "Contact Us",
    "10/index.html/credits": "Photo Credits",
    "10/index.html/login": "Sign In",
  };
  const [headerBack, setHeaderBack] = useState(null);

  // function to allow other pages to update the page title and header
  const setTitle = useCallback((title) => {
    setPageTitle(title);
  }, []);

  // update the title when the route changes
  useEffect(() => {
    setPageTitle(routeTitles[pathname] ?? "Sumo!");
  }, [pathname]);

  // signs out a logged in user, and redirects not signed in users to the login page
  async function handleAuthButtonClick() {
    setStatus("");

    if (!user) {
      navigate("10/index.html/login");
      return;
    }

    try {
      await signOut(auth);
      setStatus("You have been signed out.");
    } catch {
      setStatus("Could not sign out. Please try again.");
    }
  }

  // returns the html for the header and footer including the links to different routes
  return (
    <>
      <title>{pageTitle}</title>
      <header>
        {headerBack ? (
          <button type="button" className="header_button" onClick={headerBack}>
            Back
          </button>
        ) : (
          <button
            type="button"
            className="header_button"
            onClick={handleAuthButtonClick}
            disabled={loading}
          >
            {loading ? "Loading…" : user ? "Sign Out" : "Log In"}
          </button>
        )}

        <h1>{pageTitle}</h1>

        {user && <p>You are signed in!</p>}
        {status && <p role="status">{status}</p>}

        <nav aria-label="Main navigation">
          <ul>
            <li className={`home_li_left${pathname === "10/index.html" ? " current" : ""}`}>
              <Link
                className={pathname === "10/index.html" ? "light_anchor" : "dark_anchor"}
                to="10/index.html"
              >
                Home
              </Link>
            </li>

            <li className={`home_li_center${pathname === "10/index.html/static" ? " current" : ""}`}>
              <Link
                className={pathname === "10/index.html/static" ? "light_anchor" : "dark_anchor"}
                to="10/index.html/static"
              >
                Sumo 101
              </Link>
            </li>

            <li className={`home_li_center${pathname === "10/index.html/twostep" ? " current" : ""}`}>
              <Link
                className={pathname === "10/index.html/twostep" ? "light_anchor" : "dark_anchor"}
                to="10/index.html/twostep"
              >
                In-Depth Sumo Topics
              </Link>
            </li>

            <li className={`home_li_right${pathname === "10/index.html/contact" ? " current" : ""}`}>
              <Link
                className={pathname === "10/index.html/contact" ? "light_anchor" : "dark_anchor"}
                to="10/index.html/contact"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <Outlet context={{ setTitle, setHeaderBack }} />

      <footer>
        <p>2026 Jonathan Kelchner</p>
        <Link to="10/index.html/credits">Photo Credits</Link>
      </footer>
    </>
  );
}

// defines the public and protected routes of the app
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/10/index.html/" element={<Home />} />
        <Route path="/10/index.html/login" element={<Login />} />
        <Route path="/10/index.html/credits" element={<Credits />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/10/index.html/static" element={<StaticPage />} />
          <Route path="/10/index.html/twostep" element={<TwoStep />} />
          <Route path="/10/index.html/contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<Navigate to="/10/index.html/" replace />} />
      </Route>
    </Routes>
  );
}