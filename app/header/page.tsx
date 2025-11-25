import Link from 'next/link'


// Simple responsive NavBar compatible with Next.js (App or Pages router)
// Uses Tailwind CSS classes. If you're not using Tailwind, see the commented plain-CSS example at the end.


export default function NavBar() {
return (
<header className="bg-white shadow-sm">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex justify-between items-center h-16">
<div className="flex items-center">
<Link href="/" className="text-xl font-semibold">
MyLogo
</Link>
</div>


<nav className="hidden md:flex space-x-6">
<Link href="/" className="hover:text-blue-600">Home</Link>
<Link href="/about" className="hover:text-blue-600">About</Link>
<Link href="/login" className="hover:text-blue-600">Login</Link>
<Link href="/contact" className="hover:text-blue-600">Contact</Link>
</nav>


<div className="md:hidden">
{/* Mobile menu button - replace with a real toggle for interactive behavior */}
<button aria-label="Open menu" className="p-2 rounded-md focus:outline-none">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
</svg>
</button>
</div>
</div>
</div>
</header>
)
}