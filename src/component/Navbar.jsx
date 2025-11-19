// src/components/Navbar.js
import { useState, useEffect } from "react";
import 'remixicon/fonts/remixicon.css';

const Navbar = ({ cartItems = [], onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 5);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClasses = `fixed w-full z-50 transition-all ${isScrolled ? 'py-3 bg-white shadow-md' : 'py-4'}`;

  return (
    <nav className={navClasses}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-sky-400">
            Panda Sushi
          </h1>
          <ul className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 gap-8">
            <li>
              <a href="#home" className="hover:text-sky-500 transition-colors">Beranda</a>
            </li>
            <li>
              <a href="#About" className="hover:text-sky-500 transition-colors">Tentang Kami</a>
            </li>
            <li>
              <a href="#layanan" className="hover:text-sky-500 transition-colors">Layanan</a>
            </li>
            <li>
              <a href="Api" className="hover:text-sky-500 transition-colors">ExApi</a>
            </li>
          </ul>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg py-2">
            <ul className="space-y-2 px-4">
              <li>
                <a href="#home" className="block py-2 hover:text-sky-500">Beranda</a>
              </li>
              <li>
                <a href="#About" className="block py-2 hover:text-sky-500">Tentang Kami</a>
              </li>
              <li>
                <a href="#layanan" className="block py-2 hover:text-sky-500">Layanan</a>
              </li>
              <li>
                <a href="#Api" className="block py-2 hover:text-sky-500">ExApi</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;