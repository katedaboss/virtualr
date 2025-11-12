import { Menu, X } from "lucide-react";
import { useState } from "react";

import logo from "../assets/logo.png";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 backdrop-blur-lg z-50 border-b border-neutral-700/80 py-3">
      <div className="container px-4 mx-auto text-sm relative">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img src={logo} alt="logo" className="h-10 w-10 mr-2 " />
            <span className="text-xl tracking-tight">VirtualR</span>
          </div>

          <ul className="hidden lg:flex ml-14 space-x-12">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#workflow">Workflow</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#testimonials">Testimonials</a>
            </li>
          </ul>

          <div className="hidden lg:flex  items-center space-x-12">
            <a href="#" className="border rounded-md px-3 py-2">
              Sign In
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-md py-2 px-3"
            >
              Create an account
            </a>
          </div>

          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 flex flex-col lg:hidden p-12 bg-neutral-900 w-full items-center justify-center">
            <ul className="space-y-4 mb-4">
              <li>
                <a href="#features" onClick={toggleNavbar}>
                  Features
                </a>
              </li>
              <li>
                <a href="#workflow" onClick={toggleNavbar}>
                  Workflow
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={toggleNavbar}>
                  Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={toggleNavbar}>
                  Testimonials
                </a>
              </li>
            </ul>

            <div className="flex space-x-6 justify-center">
              <a
                href="#"
                className=" border px-3 py-2 rounded-md"
                onClick={toggleNavbar}
              >
                Sign In
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-md px-3 py-2"
                onClick={toggleNavbar}
              >
                Create an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
