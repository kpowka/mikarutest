import React from 'react'

const tiktokEmbeds = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/3JZ_D3ELwOQ'
]

export default function VideoBlock() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tiktokEmbeds.map((url, i) => (
        <div key={i} className="card p-2">
          <div className="aspect-video">
            <iframe title={`video-${i}`} src={url} frameBorder={0} allowFullScreen className="w-full h-full rounded-md"></iframe>
          </div>
        </div>
      ))}
    </div>
  )
}
