import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

interface Slide { image: string; title: string; desc?: string }

const slides: Slide[] = [
  { image: 'https://picsum.photos/1200/600?random=1', title: 'Cute Minion', desc: 'Handmade minion set' },
  { image: 'https://picsum.photos/1200/600?random=2', title: 'Otter Friend', desc: 'Sweet otter crochet' },
  { image: 'https://picsum.photos/1200/600?random=3', title: 'Dragon Baby', desc: 'Little dragon set' }
]

export default function Carousel() {
  return (
    <div className="card overflow-hidden">
      <Swiper spaceBetween={20} slidesPerView={1} loop>
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative">
              <img src={s.image} alt={s.title} className="w-full h-64 object-cover rounded-md" />
              <div className="absolute left-6 bottom-6 bg-white/90 p-4 rounded-md max-w-xs">
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-gray-600">{s.desc}</div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
