import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">

      <h1 className="text-8xl font-bold text-pink-500">
        404
      </h1>

      <h2 className="text-4xl mt-4 font-bold">
        Page Not Found
      </h2>

      <Link
        to="/"
        className="mt-8 bg-[#6B4226] text-white px-8 py-4 rounded-full hover:bg-pink-500"
      >
        Go Home
      </Link>

    </div>
  );
}

export default NotFound;