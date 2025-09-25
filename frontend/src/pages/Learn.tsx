import React, { useState } from 'react'
import Modal from '../components/Modal'
import { useNavigate } from 'react-router-dom'

export default function Learn() {
  const [code, setCode] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!code) return
    // Перейдём на страницу схемы по введённому коду
    navigate(`/schema/${encodeURIComponent(code)}`)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Введите код схемы</h1>
      <form onSubmit={onSubmit} className="flex gap-2">
        <input value={code} onChange={e => setCode(e.target.value)} placeholder="Например: 8xDa9oS" className="flex-1 p-3 border rounded-md" />
        <button className="btn-primary px-4 py-2 rounded-md">Открыть</button>
      </form>

      <p className="text-gray-600">
        Где найти код? <button className="text-lavender underline" onClick={() => setOpen(true)}>Показать пример</button>
      </p>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div>
          <h3 className="text-lg font-semibold mb-2">Пример расположения кода</h3>
          <p className="text-gray-700 mb-4">Код обычно напечатан на ярлыке внутри упаковки набора или на карточке вкладыше. Ниже пример фото с местом расположения кода и поясняющим текстом.</p>
          <img src="https://picsum.photos/800/400?random=20" alt="пример кода" className="w-full rounded-md mb-3" />
          <p className="text-sm text-gray-500">В примере код отмечен стрелкой на упаковке. Введи тот же код в поле выше.</p>
        </div>
      </Modal>
    </div>
  )
}
