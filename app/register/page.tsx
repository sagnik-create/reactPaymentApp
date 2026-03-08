"use client"
import { useRouter } from "next/navigation";
export default function Register() {
  const router = useRouter();

  const handleRegister = () => {
    router.push("/account");
  }
  return (
    <main className="min-h-screen bg-gray-100 max-w-sm mx-auto p-6 flex flex-col">

      <h1 className="text-2xl font-bold mb-6 text-purple-600">Create your PopX account</h1>

      <div className="flex flex-col gap-4">

        <div>
          <label className="text-xs text-purple-600">Full Name*</label>
          <input
            type="text"
            placeholder="Marry Doe"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-purple-600">Phone number*</label>
          <input
            type="text"
            placeholder="Marry Doe"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-purple-600">Email address*</label>
          <input
            type="email"
            placeholder="doe@gmail.com"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-purple-600">Password*</label>
          <input
            type="password"
            placeholder="mySecretPassword"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-purple-600">Company name</label>
          <input
            type="text"
            placeholder="Mary's Company"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 placeholder-gray-350 text-gray-900"
          />
        </div>

        <div className="mt-2">
          <p className="text-sm mb-2 text-purple-600">Are you an Agency?</p>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-gray-900">
              <input type="radio" name="agency" />
              Yes
            </label>

            <label className="flex items-center gap-2 text-gray-900">
              <input type="radio" name="agency" />
              No
            </label>
          </div>
        </div>

        <button className="bg-purple-600 text-white py-3 rounded-md font-semibold mt-6" onClick={handleRegister}>
          Create Account
        </button>

      </div>

    </main>
  );
}