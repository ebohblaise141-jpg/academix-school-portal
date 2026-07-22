/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public website pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Academics from './pages/public/Academics';
import Admissions from './pages/public/Admissions';
import NewsEvents from './pages/public/NewsEvents';
import GalleryPage from './pages/public/GalleryPage';
import Contact from './pages/public/Contact';
import Facilities from './pages/public/Facilities';
import Careers from './pages/public/Careers';
import FAQPage from './pages/public/FAQPage';

// Portal authentication & dashboards
import PortalLogin from './pages/portal/PortalLogin';
import StudentPortal from './pages/portal/student/StudentPortal';
import ParentPortal from './pages/portal/parent/ParentPortal';
import TeacherPortal from './pages/portal/teacher/TeacherPortal';
import AdminPortal from './pages/portal/admin/AdminPortal';

/**
 * Public Layout wrapper to render the cohesive public header and footer
 */
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes wrapped in Navbar & Footer */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/academics" element={<PublicLayout><Academics /></PublicLayout>} />
        <Route path="/admissions" element={<PublicLayout><Admissions /></PublicLayout>} />
        <Route path="/news" element={<PublicLayout><NewsEvents /></PublicLayout>} />
        <Route path="/gallery" element={<PublicLayout><GalleryPage /></PublicLayout>} />
        <Route path="/facilities" element={<PublicLayout><Facilities /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/careers" element={<PublicLayout><Careers /></PublicLayout>} />
        <Route path="/faq" element={<PublicLayout><FAQPage /></PublicLayout>} />

        {/* Portal Authorization & Interactive Dashboards (Standalone) */}
        <Route path="/login" element={<PortalLogin />} />
        <Route path="/portal/student" element={<StudentPortal />} />
        <Route path="/portal/parent" element={<ParentPortal />} />
        <Route path="/portal/teacher" element={<TeacherPortal />} />
        <Route path="/portal/admin" element={<AdminPortal />} />
      </Routes>
    </BrowserRouter>
  );
}
