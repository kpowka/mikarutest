import React from 'react'
import type { Toy } from '../type'
import { useNavigate } from 'react-router-dom'
import { recordStat } from '../api/api'

export default function ToyCard({ toy }: { toy: Toy }) {
  const navigate = useNavigate()
  const onBuy = () => {
    if (toy.marketplace) window.open(toy.marketplace, '_blank')
    recordStat(toy.id, 'marketplace')
  }

  return (
    <div className="card p-4 flex flex-col md:flex-row gap-4 items-start">
      <img src={toy.photo || `https://picsum.photos/seed/${toy.id}/300/300`} alt={toy.name} className="w-full md:w-40 h-40 object-cover rounded-md" />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{toy.name}</h3>
        </div>
        <p className="text-gray-600 mt-2">Короткое описание набора.</p>

        <div className="mt-4 flex gap-2">
          <button className="btn-primary px-4 py-2 rounded-md" onClick={onBuy}>Купить</button>
        </div>

        <div className="mt-3 text-xs text-gray-500 flex items-center gap-2">
          <img src="../assets/wildberries.svg" alt="wb" />
        </div>
      </div>
    </div>
  )
}
