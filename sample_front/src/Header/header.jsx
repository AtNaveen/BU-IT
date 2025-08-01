import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gray-500">
      <nav className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <img
            alt="logo"
            src="src/IT_DEP/cropped-logo.png"
            className="h-12 w-auto"
          />
        </div>

        {/* Hamburger Menu */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none text-3xl"
          >
            ☰
          </button>
        </div>

        {/* Menu Items */}
        <div
          className={`w-full md:flex md:items-center md:w-auto ${
            menuOpen ? 'block' : 'hidden'
          }`}
        >
          <ul className="flex flex-col md:flex-row gap-4 md:gap-7 items-center mt-4 md:mt-0 md:ml-10">
            <li>
              <a
                className="hover:text-amber-400 text-white text-xl"
                href="/home"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-amber-400 text-white text-xl"
                href="/Contact"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                className="hover:text-amber-400 text-white text-xl"
                href="/About"
              >
                About
              </a>
            </li>
            <li>
              <a
                className="hover:text-amber-400 text-white text-xl"
                href="/Help"
              >
                Help
              </a>
            </li>
            <li>
              <button
                className="bg-blue-400 text-white text-lg px-4 py-2 rounded-xl hover:bg-amber-300 hover:text-red-500"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
