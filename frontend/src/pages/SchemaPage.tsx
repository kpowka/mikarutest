import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSchemaByCode } from "../api/api"; // заменяем на поиск по коду
import type { Toy } from "../type";

type Row = { id: string; title: string; lessonText: string; lessonVideo?: string };
type ToyPart = { id: string; name: string; rows: Row[] };
type ToySchema = { id: string; name: string; materials: string[]; parts: ToyPart[]; toy?: Toy };

export default function SchemaPage() {
  const { id } = useParams<{ id: string }>();
  const [schema, setSchema] = useState<ToySchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeRow, setActiveRow] = useState<Row | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    getSchemaByCode(id) // здесь строка, а не число
      .then((res: any) => {
        setSchema(res);
      })
      .catch(() => setError("Схема не найдена"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!schema) return <div>Схема пуста</div>;
  
  return (
    <div className="space-y-6 p-4">
      {/* Игрушка */}
      <div className="card p-4 flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3">
          <img
            src={schema.toy?.photo || `https://picsum.photos/seed/schema-${schema.id}/600/600`}
            alt={schema.toy?.name || "toy"}
            className="w-full h-64 object-cover rounded-md mb-4"
          />
          <div className="font-semibold text-lg">{schema.toy?.name || schema.name}</div>
          <div className="text-sm text-gray-600 mt-2">Код: {schema.toy?.code || "—"}</div>
        </div>

        <div className="flex-1 space-y-4">
          {/* Материалы */}
          <div className="card p-4">
            <h3 className="font-semibold text-lg mb-2">Материалы</h3>
            {schema.materials.length === 0 ? (
              <div className="text-gray-600">Нет материалов</div>
            ) : (
              <ul className="list-disc list-inside text-gray-700">
                {schema.materials.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Детали */}
          <div className="card p-4">
            <h3 className="font-semibold text-lg mb-2">Детали</h3>
            {schema.parts.length === 0 ? (
              <div className="text-gray-600">Нет деталей</div>
            ) : (
              schema.parts.map((part) => (
                <div key={part.id} className="mb-4">
                  <div className="font-medium text-gray-800 mb-2">{part.name}</div>
                  <div className="space-y-2">
                    {part.rows.length === 0 && <div className="text-gray-600">Рядов нет</div>}
                    {part.rows.map((row) => (
                      <div
                        key={row.id}
                        className="p-2 border rounded-md cursor-pointer hover:bg-gray-100 flex justify-between items-center"
                        onClick={() => setActiveRow(row)}
                      >
                        <span>{row.title}</span>
                        <span className="text-sm text-lavender underline">Открыть урок</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Модалка/детальный ряд */}
          {activeRow && (
            <div className="card p-4 bg-gray-50 border-l-4 border-l-lavender">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold">{activeRow.title}</h4>
                <button onClick={() => setActiveRow(null)} className="text-red-500 font-bold">×</button>
              </div>
              <div className="mb-2 whitespace-pre-wrap">{activeRow.lessonText || "Нет текста урока"}</div>
              {activeRow.lessonVideo && (
                <iframe
                  title="Видео урок"
                  src={activeRow.lessonVideo}
                  className="w-full h-64"
                  allowFullScreen
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
