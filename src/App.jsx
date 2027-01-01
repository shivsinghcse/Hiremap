import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";
import Companies from "./pages/Companies";
import ComingSoon from "./pages/ComingSoon";
import CompanyDetails from "./pages/CompanyDetails";
import "remixicon/fonts/remixicon.css";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import Favourites from "./pages/Favourites";
import { Toaster } from "react-hot-toast";
import { supabase } from "./lib/supabaseClient";
import { useEffect, useState } from "react";
import ApplicationTracker from "./pages/ApplicationTracker";
import Careers from "./pages/Careers";

function getUsersDefaultTheme() {
  const savedThemeValue = localStorage.getItem("theme");
  let savedTheme;
  if (savedThemeValue === "dark") {
    savedTheme = "dark";
  } else if (savedThemeValue === "light") {
    savedTheme = "light";
  } else {
    savedTheme = null;
  }

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  return savedTheme || systemTheme;
}

const App = () => {
  const [session, setSession] = useState(null);
  const [theme, setTheme] = useState(getUsersDefaultTheme);

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data?.session);
    };
    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
      },
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // console.log(session?.user?.user_metadata?.userName);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        <Route element={<Layout session={session} theme={theme} handleToggleTheme={handleToggleTheme} />}>
          <Route index element={<Home />} />
          <Route path="/companies" element={<Companies session={session} />} />
          <Route
            path="/companies/:slug"
            element={<CompanyDetails session={session} />}
          />
          <Route
            path="/application-tracker"
            element={<ApplicationTracker session={session} />}
          />
          <Route path="/tools" element={<ComingSoon />} />
          <Route
            path="/add-to-favourite"
            element={<Favourites session={session} />}
          />
          <Route path="/resume-reviewer" element={<ComingSoon />} />
          <Route path="/login" element={<Login session={session} />} />
          <Route path="/signup" element={<Signup session={session} />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
