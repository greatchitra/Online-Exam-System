import React from "react";
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  // simple theme toggle with DaisyUI (class changes)
  const toggleTheme = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  };

  return (
    <div className="min-h-screen flex flex-col bg-base-200">
      {/* Navbar */}
      <header className="navbar bg-base-100 shadow sticky top-0 z-10">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl">ExamPro</Link>
        </div>
        <div className="flex-none gap-2 pr-2">
          <button className="btn btn-square" onClick={toggleTheme}>
            🌓
          </button>
        </div>
      </header>
      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-6">{children}</main>
      {/* Footer */}
      <footer className="footer footer-center p-4 bg-base-100 text-base-content">
        <aside>
          <p>© {new Date().getFullYear()} ExamPro • Made by Yashveerji</p>
        </aside>
      </footer>
    </div>
  );
};

export default Layout;