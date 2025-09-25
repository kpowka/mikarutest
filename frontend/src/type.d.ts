export interface Toy {
  id: number
  name: string
  code: string
  photo?: string
  marketplace?: string
  published?: boolean
  has_schema?: boolean
}

export interface Schema {
  id: number
  toy_id: number
  materials?: string
  details?: string
  rows?: any
}

// Материал для игрушки
type Material = {
  id: string
  name: string // например: крючок, пряжа, игла, маркер
  quantity?: string
}

// Деталь игрушки
type ToyPart = {
  id: string
  name: string // например: тело, волосы, руки
  rows: Row[] // ряды этой детали
}

// Ряд (интерактивный)
type Row = {
  id: string
  title: string // текст, например "1. 6 СБН В КА"
  lessonText: string // текст урока
  lessonVideo?: string // видео урока
  clickable: boolean
}

// Игрушка
type ToySchema = {
  id: string
  name: string // название игрушки
  materials: Material[]
  parts: ToyPart[]
}
