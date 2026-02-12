import { Link } from "react-router-dom";

function LandingNavbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600">
          Deadline Guardian
        </h1>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">

          <a href="#features" className="hover:text-blue-600 transition">
            Features
          </a>

          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>

          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>

        </div>

        {/* CTA Button */}
        <Link
          to="/dashboard"
          className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Open App
        </Link>

      </div>
    </nav>
  );
}

export default LandingNavbar;
