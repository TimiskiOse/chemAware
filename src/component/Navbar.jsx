import logo from "../assets/images/logo.png";


export default function Navbar() {
  return (
    <header
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img className="w-20 h-20" src={logo} alt="TEP Logo" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white transition-colors">
          <a href="#" className="hover:text-ateGreen transition">
            Home
          </a>
          <a href="#partners" className="hover:text-ateGreen transition">
            Partners
          </a>
          <a href="#gallery" className="hover:text-ateGreen transition">
            Gallery
          </a>

          <a
            href="/register"
            className="register-btn px-5 py-2 bg-white text-black rounded font-semibold hover:bg-gray-100 transition inline-flex items-center gap-2"
          >
            Register Now
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>

            <a
            href="/signIn"
            className="register-btn px-5 py-2 bg-white text-black rounded font-semibold hover:bg-gray-100 transition inline-flex items-center gap-2"
          >
            Sign In
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-white">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
