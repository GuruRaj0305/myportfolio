import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./header/Header";
import Footer from "../pages/home/Footer";
import { PROJECTS } from "../data";

export default function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const titles = {
      "/": "Full Stack Software Engineer",
      "/projects": "Projects & Skills",
      "/experience": "Experience",
      "/contact": "Let’s Connect",
    };
    const project = pathname.startsWith("/project/")
      ? PROJECTS[pathname.split("/")[2]]
      : null;
    document.title = `${titles[pathname] || project?.name || "Page not found"} — Gururaj HR`;
    if (previousPath.current !== pathname) {
      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main ref={mainRef} id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              Loading the next chapter…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
