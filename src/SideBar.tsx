import React, { useEffect, useRef, useState } from "react";
import { IoMoon } from "react-icons/io5";

export default function SideBar() {
  const [isDark, setIsDark] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = drawerOpen ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // optional: focus first focusable inside drawer when it opens
  useEffect(() => {
    if (drawerOpen) {
      setTimeout(() => {
        panelRef.current
          ?.querySelector<HTMLElement>("button, input, a")
          ?.focus();
      }, 120); // after animation start
    }
  }, [open]);

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  });

  function toggleTheme() {
    const root = document.documentElement;

    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.removeItem("theme");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  }
  return (
    <>
      <header
        className="
        w-full
        md:w-24
        bg-gray-800
        text-gray-800 dark:text-gray-100
        md:rounded-r-lg shadow
        z-50
        p-4
        md:h-screen md:sticky md:top-0 md:flex md:flex-col md:justify-between
      "
      >
        <img
          src="https://img.freepik.com/free-vector/logo-design-combination-letters-u-i_557339-378.jpg?semt=ais_hybrid&w=740&q=80"
          alt="logo image"
        />

        <button
          onClick={() => setDrawerOpen(true)}
          className="
                        mt-6 mx-auto
                        px-4 py-2
                        rounded
                        bg-purple-600 text-white
                        hover:bg-purple-700
                        transition
                        block
                    "
        >
          New
        </button>
        <div>
          <div
            onClick={toggleTheme}
            className="text-white hover:text-purple-500 flex justify-center"
          >
            {isDark ? (
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
                </svg>
              </span>
            ) : (
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            )}
          </div>

          <div className="border-t-red-700 mt-8">
            <div
              className="
                        w-12 h-12 mx-auto
                        rounded-full
                        overflow-hidden
                        border-3 border-transparent
                        hover:border-purple-500
                        transition-colors
  "
            >
              <img
                src="https://img.freepik.com/free-psd/3d-illustration-with-online-avatar_23-2151303097.jpg?semt=ais_hybrid&w=740&q=80"
                alt="User avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div
        className={`
                    fixed top-0 bottom-0
                    md:left-20 left-0
                    right-0 z-40
                    bg-black/40
                    transition-opacity
                    ${
                      drawerOpen
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }
                `}
        onClick={() => setDrawerOpen(false)}
      />

      {/* DRAWER */}
      <div
        className={`
                    fixed top-0 left-0 md:left-24 z-40
                    h-screen w-[420px] max-w-full
                    bg-white dark:bg-gray-900
                    shadow-xl
                    transform transition-transform duration-300
                    ${drawerOpen ? "translate-x-0" : "-translate-x-full"}
                    `}
      >
        <div className="p-6 flex justify-between items-center border-b">
          <h2 className="text-lg font-semibold">New Invoice</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
        </div>

        {/* Placeholder — form will go here later */}
        <div className="p-6 text-gray-500">Invoice form goes here</div>
      </div>
    </>
  );
}
