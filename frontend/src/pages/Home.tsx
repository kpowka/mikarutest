import React, { useEffect, useState } from 'react'
import Carousel from '../components/Carousel'
import VideoBlock from '../components/VideoBlock'
import ToyCard from '../components/ToyCard'
import { getToys } from '../api/api'
import type { Toy } from '../types'

export default function Home() {
  const [toys, setToys] = useState<Toy[]>([])
  const [loading, setLoading] = useState(true)

 useEffect(() => {
  getToys().then((data: Toy[]) => {  // <--- тут
    setToys(data)
  }).catch(() => {
      // ignore
    }).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <Carousel />

      <section>
        <h2 className="text-2xl font-semibold mb-4">Наши видео</h2>
        <VideoBlock />
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Наши наборы</h2>
        </div>

        {loading ? (
          <div className="text-center py-20">Загрузка...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {toys.map(t => (
              <ToyCard key={t.id} toy={t} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
