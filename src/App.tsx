function App() {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center min-h-screen bg-gray-100 px-[10rem]">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center max-w-md mb-10 md:mb-0">
        <h1 className="text-blue-600 text-5xl font-bold">facebook</h1>
        <p className="text-xl mt-4">
          Connect with friends and the world around you on Facebook.
        </p>
      </div>

      {/* Right Section - Login Card */}
      <div className="flex-1 flex justify-center">
        <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-sm">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Email or Phone Number"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Log In
            </button>
          </form>

          <div className="text-center mt-4">
            <a href="#" className="text-blue-600 text-sm hover:underline">
              Forgot password?
            </a>
          </div>

          <hr className="my-4" />

          <div className="flex justify-center">
            <button className="bg-green-500 text-white py-3 px-5 rounded-lg font-semibold hover:bg-green-600 transition">
              Create New Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
