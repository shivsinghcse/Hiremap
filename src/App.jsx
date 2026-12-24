import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./components/Layout"
import NotFound from "./pages/NotFound";
import Companies from "./pages/Companies";
import ComingSoon from "./pages/ComingSoon";
import CompanyDetails from "./pages/CompanyDetails";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:slug" element={<CompanyDetails />} />
        <Route path="/login" element={<ComingSoon />} />
        <Route path="/signup" element={<ComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    
  )
}

export default App;