import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold">MERN App</Link>
          <div>
            <Link to="/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create New</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}