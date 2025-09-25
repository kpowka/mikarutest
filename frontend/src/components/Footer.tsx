import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white mt-12 border-t">
      <div className="container px-4 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-bold">Lavender Sets</div>
          <div className="text-sm text-gray-600">Контакты: +7 900 000 00 00 | email@example.com</div>
        </div>
        <div className="text-sm text-gray-500">© {new Date().getFullYear()} Lavender Sets</div>
      </div>
    </footer>
  )
}
