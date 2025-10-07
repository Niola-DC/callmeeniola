"use client";

import { useState } from "react";
import {
  Contact,
  Home,
  Menu,
  PersonStanding,
  PhoneIcon,
  Projector,
  X,
} from "lucide-react";
import { ThemeProps } from "../types";

export default function Header({ isDarkMode }: ThemeProps) {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  const links = [
    { name: "Home", href: "#home", Icon: Home },
    { name: "About", href: "#about", Icon: PersonStanding },
    { name: "Projects", href: "#projects", Icon: Projector },
    { name: "Contact", href: "#contact", Icon: Contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full py-8 z-50 transition-colors duration-300 ${
        isDarkMode ? "" : "bg-white/80 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4">
        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 items-center">
          {links.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                className={`flex items-center gap-2 font-medium transition ${
                  isDarkMode
                    ? "text-gray-300 hover:text-orange-400"
                    : "text-gray-800 hover:text-orange-600"
                }`}
              >
                <Icon size={18} />
                {name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className={`md:hidden p-2 rounded-lg transition ${
            isDarkMode ? "hover:bg-gray-800 text-gray-100" : "hover:bg-gray-100 text-gray-800"
          }`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Dropdown */}
        {open && (
          <ul
            className={`absolute top-full left-0 w-full shadow-md flex flex-col items-center py-4 md:hidden transition ${
              isDarkMode ? "bg-blue-950 text-gray-100" : "bg-white text-gray-800"
            }`}
          >
            {links.map(({ name, href, Icon }) => (
              <li key={name} className="py-2">
                <a
                  href={href}
                  className={`flex items-center gap-2 font-medium transition ${
                    isDarkMode
                      ? "text-gray-200 hover:text-orange-400"
                      : "text-gray-800 hover:text-orange-600"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={18} />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
