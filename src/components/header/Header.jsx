import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import Logo from "../../assets/Logo/Logo.svg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent z-50 p-7">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 ">
        <div className="flex items-center">
          <img src={Logo} alt="Logo" className="h-6 w-auto" />
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>

        <nav
          className={`md:flex md:space-x-12 font-medium font-poppins 
          ${
            isOpen
              ? "flex flex-col space-y-4 p-4 bg-black absolute top-full left-0 w-full text-white z-40"
              : "hidden md:flex md:flex-row md:bg-transparent md:p-0 md:text-gray-600"
          }`}
        >
          <a
            href="#home"
            className="text-white hover:text-goldish transition transform hover:-translate-y-1"
          >
            Home
          </a>
          <a
            href="#why-choose-us"
            className=" text-white hover:text-goldish transition transform hover:-translate-y-1"
          >
            Why choose us
          </a>
          <a
            href="#contacts"
            className="text-white hover:text-goldish transition transform hover:-translate-y-1"
          >
            Contacts
          </a>

          <div className="flex items-center space-x-2 cursor-pointer hover:text-goldish transition md:hidden mt-2">
            <FaUserCircle size={20} />
            <span className="font-poppins">Account</span>
          </div>
        </nav>

        <div className="hidden md:flex items-center space-x-2 cursor-pointer text-white hover:text-goldish transition">
          <FaUserCircle size={20} />
          <span className="font-poppins">Account</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
