import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()

  return (
    <header className="bg-white shadow-sm">
      <div className="container px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-lavender flex items-center justify-center text-white font-bold">LS</div>
          <div>
            <div className="font-semibold text-lg">Lavender Sets</div>
            <div className="text-xs text-gray-500">Handmade crochet toys</div>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="px-3 py-2 rounded-md hover:bg-gray-100">наши наборы</button>
          <button onClick={() => navigate('/')} className="px-3 py-2 rounded-md hover:bg-gray-100">лого</button>
          <Link to="/learn">
            <button className="px-3 py-2 rounded-md bg-lavender text-white">схема</button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
