export default function Settings() {
  return (
    <div className="flex flex-col items-center justify-start h-screen bg-gray-50 p-6">
      <h1 className="text-xl font-bold mb-6 w-full">Account Settings</h1>

      <div className="flex items-center gap-4 w-full bg-white p-4 rounded-md shadow">
        <img
          src="https://i.pravatar.cc/100" // placeholder profile pic
          alt="Profile"
          className="w-16 h-16 rounded-full"
        />
        <div>
          <h2 className="font-bold">Marry Doe</h2>
          <p className="text-gray-600">marry@gmail.com</p>
        </div>
      </div>

      <p className="mt-4 text-gray-700 text-sm">
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy eirmod
        tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.
      </p>
    </div>
  );
}
