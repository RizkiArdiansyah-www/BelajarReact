function Navbar({ title }) {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold text-purple-400">{title}</h1>
      <ul className="flex gap-6 text-sm">
        <li className="hover:text-purple-400 cursor-pointer">Home</li>
        <li className="hover:text-purple-400 cursor-pointer">Anime</li>
        <li className="hover:text-purple-400 cursor-pointer">About</li>
      </ul>
    </nav>
  )
}

export default Navbar