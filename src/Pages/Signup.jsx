export default function Signup() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Create your PopX account</h1>

      <form className="w-72 flex flex-col gap-4">
        <input type="text" placeholder="Full Name*" className="border p-2 rounded-md" />
        <input type="text" placeholder="Phone number*" className="border p-2 rounded-md" />
        <input type="email" placeholder="Email address*" className="border p-2 rounded-md" />
        <input type="password" placeholder="Password*" className="border p-2 rounded-md" />
        <input type="text" placeholder="Company name" className="border p-2 rounded-md" />

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-1">
            <input type="radio" name="agency" value="yes" />
            Yes
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" name="agency" value="no" />
            No
          </label>
        </div>

        <button type="submit" className="bg-purple-600 text-white py-2 rounded-md">
          Create Account
        </button>
      </form>
    </div>
  );
}
