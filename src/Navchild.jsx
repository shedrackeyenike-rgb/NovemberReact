import React, { useState, useEffect } from "react";

function Navchild() {
  const [atBottom, setAtBottom] = useState(false);
  const [showBottomNav, setShowBottomNav] = useState(true);
  let scrollTimeout;

  useEffect(() => {
    const handleScroll = () => {
      const scrolledPast = window.scrollY > 300;
      setAtBottom(scrolledPast);

    
      if (scrolledPast) {
        setShowBottomNav(true);

       
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => setShowBottomNav(false), 3500);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div
      className={`fixed z-50 transition-all duration-700 ease-in-out flex items-center justify-between px-8 py-4
        ${
          atBottom
            ? `bottom-[39px] left-1/2 -translate-x-1/2 w-fit bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20
              ${showBottomNav ? "opacity-100" : "opacity-0"}`
            : "top-0 left-0 w-full bg-gradient-to-r from-white/10 via-red-800 to-white/10 shadow-lg backdrop-blur-sm"
        }`}
    >
      {!atBottom && (
        <div className="font-extrabold text-white tracking-tight flex items-center gap-2">
          <span className="text-3xl">🌐</span>
          <span className="text-[28px]">WebSoft Devs</span>
        </div>
      )}

      <ol
        className={`flex items-center gap-x-8 font-medium text-white transition-all duration-500 ${
          atBottom ? "text-[18px]" : "text-[20px]"
        }`}
      >
        <li  className="relative group">
          <a href="">Home</a>
          <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-white group-hover:w-full transition-all duration-300"></span>
        </li>
        <li className="relative group">
          <a href="">About</a>
          <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-white group-hover:w-full transition-all duration-300"></span>
        </li>
        <li className="relative group">
          <a href="">Contact</a>
          <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-white group-hover:w-full transition-all duration-300"></span>
        </li>
      </ol>
    </div>
  );
}

export default Navchild;
