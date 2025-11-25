import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
        

        <button >
          <Link href="/login" className="hover:text-blue-600">Login</Link>
        </button>
      </div>
    </div>
  );
}