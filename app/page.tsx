import Link from 'next/link'


export default function Home() {
 return (
  <main className="min-h-screen flex flex-col justify-end bg-gray-100 max-w-sm mx-auto p-6">
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-black">Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
    </div>
    <div className="flex flex-col gap-3">
        <Link href="/register">
          <button className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold">
            Create Account
          </button>
        </Link>

        <Link href="/login">
          <button className="w-full bg-purple-200 text-purple-900 py-3 rounded-md font-semibold">
            Already Registered? Login
          </button>
        </Link>
      </div>
  </main>
 )
}
