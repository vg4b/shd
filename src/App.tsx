import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { LanguageProvider } from './contexts/LanguageContext';
import HomePage from './pages/HomePage';
import HostingAiPage from './pages/HostingAiPage';
import DomainsPage from './pages/DomainsPage';
import VpsOnPage from './pages/VpsOnPage';
import VpsSsdPage from './pages/VpsSsdPage';
// import CdPage from './pages/CdPage';
import DiskPage from './pages/DiskPage';
import MailhostingPage from './pages/MailhostingPage';
import RenewalPage from './pages/RenewalPage';
import BlackFridayPage from './pages/BlackFridayPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';

const AppContent: React.FC = () => {
  const routes = [
    { path: "", element: <HomePage /> },
    { path: "hosting-ai", element: <HostingAiPage /> },
    // Legacy URLs of services replaced by Hosting AI² (canonical -> /hosting-ai/)
    { path: "webhosting-nolimit", element: <HostingAiPage /> },
    { path: "webhosting-lowcost", element: <HostingAiPage /> },
    { path: "wordpress-hosting", element: <HostingAiPage /> },
    { path: "website", element: <HostingAiPage /> },
    { path: "domains", element: <DomainsPage /> },
    { path: "vps-on", element: <VpsOnPage /> },
    { path: "vps-ssd", element: <VpsSsdPage /> },
    { path: "disk", element: <DiskPage /> },
    { path: "mailhosting", element: <MailhostingPage /> },
    { path: "renewal", element: <RenewalPage /> },
    { path: "black-friday", element: <BlackFridayPage /> },
    { path: "privacy", element: <PrivacyPolicyPage /> },
    { path: "about", element: <AboutPage /> },
    { path: "contact", element: <ContactPage /> },
    { path: "blog", element: <BlogPage /> },
    { path: "blog/:slug", element: <BlogPostPage /> }
  ];

  return (
    <Routes>
      {/* Routes with language prefixes (including default 'cs') */}
      {["cs", "en", "pl", "sk", "de", "it"].map(lang => 
        routes.map(({ path, element }) => {
          const routePath = lang === "cs" 
            ? `/${path}` // Default language without prefix
            : `/${lang}${path ? `/${path}` : ""}`; // Other languages with prefix
          
          return (
            <Route 
              key={`${lang}/${path}`} 
              path={routePath}
              element={element} 
            />
          );
        })
      ).flat()}

      {/* Catch-all redirect to home page */}
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </Router>
  );
}

export default App;
