import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Plane } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Packages", path: "/packages" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isHome
          ? scrolled
            ? "bg-white/90 backdrop-blur-lg shadow-md py-4"
            : "bg-transparent py-6"
          : "bg-white shadow-md py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg shadow-md">
            <Plane className="w-5 h-5 text-white" />
          </div>
          <span
            className={`text-xl font-bold transition-colors ${
              isHome
                ? scrolled
                  ? "text-primary"
                  : "text-white"
                : "text-primary"
            }`}
          >
            VoyageCo
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative font-medium transition-colors ${
                  isHome
                    ? scrolled
                      ? "text-gray-800"
                      : "text-white"
                    : "text-gray-800"
                } ${
                  isActive ? "text-primary" : "hover:text-primary"
                }`}
              >
                {link.name}

                {/* Active underline */}
                {isActive && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-primary rounded-full"></span>
                )}
              </Link>
            );
          })}

          {/* Book Now Button */}
          <Link to="/book">
            <Button variant={isHome && !scrolled ? "white" : "primary"}>
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X
              className={
                isHome
                  ? scrolled
                    ? "text-gray-800"
                    : "text-white"
                  : "text-gray-800"
              }
            />
          ) : (
            <Menu
              className={
                isHome
                  ? scrolled
                    ? "text-gray-800"
                    : "text-white"
                  : "text-gray-800"
              }
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 font-medium hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <Link to="/book" onClick={() => setIsOpen(false)}>
              <Button className="w-full">Book Now</Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
