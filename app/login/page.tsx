"use client"

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/account");
  }
  return (
    <main className="min-h-screen bg-gray-100 max-w-sm mx-auto p-6 flex flex-col">

      <h1 className="text-2xl font-bold mb-2 text-purple-600">Signin to your PopX account</h1>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="flex flex-col gap-4">

        <div>
          <label className="text-xs text-purple-600">Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full border rounded-md px-3 py-2 mt-1"
          />
        </div>

        <div>
          <label className="text-xs text-purple-600">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full border rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

      <button className="bg-purple-600 py-3 rounded-md font-semibold text-white" onClick = {handleLogin}>
          Login
        </button>

      </div>

    </main>
  );
}