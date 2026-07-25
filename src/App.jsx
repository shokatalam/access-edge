import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import ServiceInstallation from "./pages/ServiceInstallation";
import ServiceRepairs from "./pages/ServiceRepairs";
import ServiceSpring from "./pages/ServiceSpring";
import ServiceOpener from "./pages/ServiceOpener";
import ServiceEmergency from "./pages/ServiceEmergency";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import BlogDetail from "./pages/BlogDetail";
import LocationsIndex from "./pages/LocationsIndex";
import LocationPage from "./pages/LocationPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/new-garage-door-installation" element={<ServiceInstallation />} />
          <Route path="/garage-door-repairs" element={<ServiceRepairs />} />
          <Route path="/spring-replacement" element={<ServiceSpring />} />
          <Route path="/opener-repair-and-installation" element={<ServiceOpener />} />
          <Route path="/emergency-service" element={<ServiceEmergency />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/locations" element={<LocationsIndex />} />
          <Route path="/locations/new-garage-door-installation-:id" element={<LocationPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
