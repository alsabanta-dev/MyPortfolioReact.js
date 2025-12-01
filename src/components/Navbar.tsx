import { FaEnvelope } from 'react-icons/fa6'

export default function Navbar() {
  return (
    <div className="grid grid-cols-3 gap-4 px-8 py-4 items-center w-screen bg-red-400">
      <div className="flex items-center gap-4">
        <img
          src="/logo.svg"
          className="w-8 h-8 rounded-full bg-gray-800"
          alt="Logo"
        />
        <h1 className="font-semibold text-2xl">Alsabanta</h1>
      </div>
      <div className="flex gap-8">
        <a
          href="#"
          className="hover:text-gray-700 transition-colors duration-300"
        >
          Home
        </a>
        <a
          href="#"
          className="hover:text-gray-700 transition-colors duration-300"
        >
          About
        </a>
        <a
          href="#"
          className="hover:text-gray-700 transition-colors duration-300"
        >
          Projects
        </a>
        <a
          href="#"
          className="hover:text-gray-700 transition-colors duration-300"
        >
          Experience
        </a>
        <a
          href="#"
          className="hover:text-gray-700 transition-colors duration-300"
        >
          Contact
        </a>
      </div>
      <div className="flex justify-end">
        <a
          href="#"
          className="flex items-center gap-2 hover:text-gray-700 transition-colors duration-300"
        >
          <FaEnvelope scale={16} />
          <span>simbadeeb@gmail.com</span>
        </a>
      </div>
    </div>
  )
}
