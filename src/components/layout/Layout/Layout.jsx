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

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return undefined;

    let observer;
    let contentObserver;
    let timeout;
    let fallbackTimeout;
    const revealPage = () => {
      const main = mainRef.current;
      if (!main) return;
      const elements = main.querySelectorAll(
        'section, article, [class*="card"], [class*="grid"] > *'
      );
      if (![...elements].some((element) => !element.classList.contains('page-reveal'))) return;
      observer?.disconnect();

      if (!('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('page-reveal', 'page-reveal--visible'));
        return;
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('page-reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

      elements.forEach((element) => {
        if (element.classList.contains('page-reveal')) return;
        element.classList.add('page-reveal');
        observer.observe(element);
      });
    };

    timeout = window.setTimeout(revealPage, 80);
    fallbackTimeout = window.setTimeout(() => {
      mainRef.current?.querySelectorAll('.page-reveal').forEach((element) => {
        element.classList.add('page-reveal--visible');
      });
    }, 3500);
    contentObserver = new MutationObserver(() => {
      const main = mainRef.current;
      if (!main) return;
      const elements = main.querySelectorAll(
        'section, article, [class*="card"], [class*="grid"] > *'
      );
      if ([...elements].some((element) => !element.classList.contains('page-reveal'))) revealPage();
    });
    contentObserver.observe(mainRef.current, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(fallbackTimeout);
      observer?.disconnect();
      contentObserver?.disconnect();
    };
  }, [pathname]);

  return (
    <div className="layout">
      <a href="#main" className="layout__skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} className="layout__main">
        <div className="layout__route" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
