import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getToySchema, saveToySchema } from "../api/api";
import { getSchemaByCode } from "../api/api";

type Material = { id: string; name: string };
type Row = { id: string; title: string; lessonText: string; lessonVideo?: string };
type ToyPart = { id: string; name: string; rows: Row[] };
type ToySchema = { id: string; toyId: string; name: string; materials: Material[]; parts: ToyPart[] };

type ModalProps = { open: boolean; onClose: () => void; children: React.ReactNode };
function Modal({ open, onClose, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        {children}
        <div className="mt-4 text-right">
          <button className="px-4 py-2 border rounded" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ToyEditor() {
  const navigate = useNavigate();
  const { toyId } = useParams<{ toyId: string }>(); // получаем id игрушки из URL

  const [toy, setToy] = useState<ToySchema>({
    id: toyId || Date.now().toString(),
    toyId: toyId || "",
    name: "",
    materials: [],
    parts: [],
  });

  const [selectedPart, setSelectedPart] = useState<ToyPart | null>(null);
  const [selectedRow, setSelectedRow] = useState<Row | null>(null);
  const [rowTemp, setRowTemp] = useState<Row>({ id: "", title: "", lessonText: "", lessonVideo: "" });

  // --- Загрузка существующей схемы ---
  useEffect(() => {
    if (!toyId) return;
    async function fetchSchema() {
      try {
        const schema = await getToySchema(toyId ?? "");
        setToy({ ...schema, toyId: toyId ?? "" });
      } catch (err) {
        console.log("Схема не найдена, создаём новую");
      }
    }
    fetchSchema();
  }, [toyId]);

  // --- Материалы ---
  const addMaterial = () => {
    setToy({ ...toy, materials: [...toy.materials, { id: Date.now().toString(), name: "" }] });
  };
  const updateMaterial = (id: string, value: string) => {
    setToy({ ...toy, materials: toy.materials.map(m => (m.id === id ? { ...m, name: value } : m)) });
  };
  const removeMaterial = (id: string) => {
    setToy({ ...toy, materials: toy.materials.filter(m => m.id !== id) });
  };

  // --- Детали ---
  const addPart = () => {
    const newPart: ToyPart = { id: Date.now().toString(), name: "", rows: [] };
    setToy({ ...toy, parts: [...toy.parts, newPart] });
  };
  const updatePartName = (id: string, value: string) => {
    setToy({ ...toy, parts: toy.parts.map(p => (p.id === id ? { ...p, name: value } : p)) });
  };
  const removePart = (id: string) => {
    setToy({ ...toy, parts: toy.parts.filter(p => p.id !== id) });
    if (selectedPart?.id === id) setSelectedPart(null);
  };

  // --- Ряды ---
  const addRow = (part: ToyPart) => {
    const newRow: Row = { id: Date.now().toString(), title: "", lessonText: "", lessonVideo: "" };
    const updatedPart = { ...part, rows: [...part.rows, newRow] };
    setToy({ ...toy, parts: toy.parts.map(p => (p.id === part.id ? updatedPart : p)) });
    setSelectedPart(updatedPart);
  };
  const removeRow = (part: ToyPart, rowId: string) => {
    const updatedPart = { ...part, rows: part.rows.filter(r => r.id !== rowId) };
    setToy({ ...toy, parts: toy.parts.map(p => (p.id === part.id ? updatedPart : p)) });
    setSelectedPart(updatedPart);
    if (selectedRow?.id === rowId) setSelectedRow(null);
  };
  const openRowModal = (row: Row) => {
    setSelectedRow(row);
    setRowTemp({ ...row });
  };
  const saveRow = () => {
    if (!selectedPart || !selectedRow) return;
    const updatedRows = selectedPart.rows.map(r => (r.id === rowTemp.id ? rowTemp : r));
    const updatedPart = { ...selectedPart, rows: updatedRows };
    setToy({ ...toy, parts: toy.parts.map(p => (p.id === selectedPart.id ? updatedPart : p)) });
    setSelectedPart(updatedPart);
    setSelectedRow(null);
  };

  // --- Сохранение схемы ---
  const saveSchema = async () => {
    try {
      // Устанавливаем toyId перед сохранением
      const schemaToSave = { ...toy, toyId: toyId || toy.id };
      await saveToySchema(schemaToSave);
      alert("Схема сохранена!");
      navigate("/adminpanel");
    } catch (err) {
      alert("Ошибка при сохранении схемы");
      console.error(err);
    }
  };

  const { toyCode } = useParams<{ toyCode: string }>();

useEffect(() => {
  if (!toyCode) return;
  async function fetchSchema() {
    try {
      const schema = await getSchemaByCode(toyCode);
      setToy({ ...schema, toyId: schema.toyId || "" });
    } catch (err) {
      console.log("Схема не найдена, создаём новую");
    }
  }
  fetchSchema();
}, [toyCode]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {/* Левая колонка */}
      <div className="col-span-1 space-y-4">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Игрушка: {toy.name || "(название)"}</h3>
          <input
            className="w-full border p-2 rounded mb-2"
            placeholder="Название игрушки"
            value={toy.name}
            onChange={e => setToy({ ...toy, name: e.target.value })}
          />

          <h4 className="font-semibold mt-2 mb-1">Материалы</h4>
          {toy.materials.map(m => (
            <div key={m.id} className="flex gap-2 mb-1 items-center">
              <input
                className="border p-1 flex-1 rounded"
                value={m.name}
                onChange={e => updateMaterial(m.id, e.target.value)}
              />
              <button className="px-2 py-1 text-red-500" onClick={() => removeMaterial(m.id)}>×</button>
            </div>
          ))}
          <button className="btn-primary mt-2" onClick={addMaterial}>Добавить материал</button>
        </div>

        <div className="card p-4">
          <h4 className="font-semibold mb-2">Детали</h4>
          {toy.parts.map(p => (
            <div key={p.id} className="p-2 border rounded mb-1 flex gap-2 items-center">
              <input
                className="border p-1 flex-1 rounded"
                value={p.name}
                onChange={e => updatePartName(p.id, e.target.value)}
              />
              <button className="px-2 py-1 border rounded" onClick={() => setSelectedPart(p)}>Редактировать</button>
              <button className="px-2 py-1 text-red-500 border rounded" onClick={() => removePart(p.id)}>×</button>
            </div>
          ))}
          <button className="btn-primary mt-2" onClick={addPart}>Добавить деталь</button>
        </div>
      </div>

      {/* Правая колонка: ряды */}
      {selectedPart && (
        <div className="col-span-2 space-y-4">
          <h3 className="font-semibold mb-2">Ряды детали: {selectedPart.name}</h3>
          {selectedPart.rows.map(row => (
            <div key={row.id} className="flex gap-2 mb-1 items-center">
              <input className="border p-1 flex-1 rounded" value={row.title} readOnly />
              <button className="px-2 py-1 border rounded" onClick={() => openRowModal(row)}>Редактировать</button>
              <button className="px-2 py-1 text-red-500 border rounded" onClick={() => removeRow(selectedPart, row.id)}>×</button>
            </div>
          ))}
          <button className="btn-primary mt-2" onClick={() => addRow(selectedPart)}>Добавить ряд</button>
        </div>
      )}

      {/* Модалка для редактирования ряда */}
      <Modal open={!!selectedRow} onClose={() => setSelectedRow(null)}>
        <h3 className="font-semibold mb-2">Редактировать ряд</h3>
        <input
          className="w-full border p-2 rounded mb-2"
          placeholder="Название ряда"
          value={rowTemp.title}
          onChange={e => setRowTemp({ ...rowTemp, title: e.target.value })}
        />
        <textarea
          className="w-full border p-2 rounded mb-2"
          placeholder="Текст урока"
          value={rowTemp.lessonText}
          onChange={e => setRowTemp({ ...rowTemp, lessonText: e.target.value })}
        />
        <input
          className="w-full border p-2 rounded mb-2"
          placeholder="Ссылка на видео"
          value={rowTemp.lessonVideo}
          onChange={e => setRowTemp({ ...rowTemp, lessonVideo: e.target.value })}
        />
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 border rounded" onClick={() => setSelectedRow(null)}>Отмена</button>
          <button className="btn-primary px-4 py-2 rounded" onClick={saveRow}>Сохранить</button>
        </div>
      </Modal>

      <button className="btn-primary mt-4 col-span-3" onClick={saveSchema}>Сохранить схему</button>
    </div>
  );
}
