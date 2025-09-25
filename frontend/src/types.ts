// src/types.ts

// Игрушка
export interface Toy {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
  stock: number;
  code: string; // код для схемы
  marketplaceUrl?: string; // ссылка на маркетплейс
}

// Схема игрушки
export interface Schema {
  id: number;
  toyId: number;       // ID игрушки
  materials: string[]; // список материалов
  details: string[];   // детали: тело, руки, волосы и т.д.
  rows: Row[];         // ряды с уроками и видео
}

export interface Row {
  number: number;      // номер ряда
  lessonUrl: string;   // ссылка на урок (открывается в новой вкладке)
  videoUrl: string;    // ссылка на видео
}

// Ответ API (универсальный)
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Заказ (если понадобится для корзины/будущего расширения)
export interface Order {
  id: number;
  toys: Toy[];
  totalPrice: number;
  createdAt: string;
}

// Пользователь (например, админ)
export interface User {
  id: number;
  username: string;
  role: "admin" | "user";
}
