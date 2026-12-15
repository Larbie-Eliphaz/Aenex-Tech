import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import "./Layout.css";

import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
export default function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Skip the initial load, then move focus to the page content on navigation
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="layout">
      <a href="#main" className="layout__skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
