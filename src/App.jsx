import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./components/Layout"
import NotFound from "./pages/NotFound";
import Companies from "./pages/Companies";
import ComingSoon from "./pages/ComingSoon";
import CompanyDetails from "./pages/CompanyDetails";
import 'remixicon/fonts/remixicon.css'
import Signup from "./pages/Signup";
import Login from "./pages/Login"
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:slug" element={<CompanyDetails />} />
        <Route path="/application-tracker" element={<ComingSoon />} />
        <Route path="/tools" element={<ComingSoon />} />
        <Route path="/add-to-favourite" element={<ComingSoon />} />
        <Route path="/resume-reviewer" element={<ComingSoon />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/careers" element={<ComingSoon />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    
  )
}

export default App;