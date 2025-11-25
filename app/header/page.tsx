import Link from "next/link";

export default function NavBar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold">
            MyLogo
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/login" className="hover:text-blue-600">Login</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </nav>

          {/* Mobile Menu Icon (Just for look, no action) */}
          <div className="md:hidden">
            <button className="p-2">
              <svg width="24" height="24" fill="none">
                <path d="M4 6h16M4 12h16M4 18h16" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu (Always visible on small screens) */}
        <nav className="flex flex-col mt-3 space-y-3 md:hidden pb-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/login" className="hover:text-blue-600">Login</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>

      </div>
    </header>
  );
}
