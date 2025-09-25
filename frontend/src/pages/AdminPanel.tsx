import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToys, addToy } from '../api/api';
import type { Toy } from '../type';
import Modal from '../components/Modal';

function SimpleBarChart({ data }: { data: { name: string, marketplace: number, schema: number }[] }) {
  const max = Math.max(1, ...data.flatMap(d => [d.marketplace, d.schema]));
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-4">Статистика переходов</h3>
      <div className="space-y-3">
        {data.map((d, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="w-40 text-sm">{d.name}</div>
            <div className="flex-1 bg-gray-100 h-8 rounded-md relative">
              <div style={{ width: `${(d.marketplace / max) * 100}%` }} className="absolute left-0 top-0 bottom-0 bg-lavender rounded-l-md" />
              <div style={{ width: `${(d.schema / max) * 100}%` }} className="absolute left-0 top-0 bottom-0 bg-[rgba(70,70,70,0.12)] rounded-l-md ml-1" />
            </div>
            <div className="w-24 text-sm text-right">
              <div>MP: {d.marketplace}</div>
              <div>SC: {d.schema}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const navigate = useNavigate(); // <-- добавлено
  const [toys, setToys] = useState<Toy[]>([]);
  const [loading, setLoading] = useState(true);
  const [openAdd, setOpenAdd] = useState(false);
  const [form, setForm] = useState<{ name: string, code: string, photo?: string, marketplace?: string, published?: boolean, has_schema?: boolean }>({
    name: '', code: '', photo: '', marketplace: '', published: false, has_schema: false
  });
  const [selectedToy, setSelectedToy] = useState<Toy | null>(null);
  const [statsData, setStatsData] = useState<{ name: string, marketplace: number, schema: number }[]>([]);

  const fetchToys = () => {
    setLoading(true);
    getToys().then((list) => {
      setToys(list || []);
      setStatsData((list || []).map((t: any) => ({ name: t.name, marketplace: Math.floor(Math.random() * 50), schema: Math.floor(Math.random() * 30) })));
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchToys();
  }, []);

  const onAddToy = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addToy(form);
      setOpenAdd(false);
      setForm({ name: '', code: '', photo: '', marketplace: '', published: false, has_schema: false });
      fetchToys();
    } catch (err) {
      alert('Ошибка при добавлении игрушки');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      <div className="md:col-span-1 card p-4">
        <h3 className="font-semibold mb-3">Список наборов</h3>
        <div className="space-y-2">
          {loading ? <div>Загрузка...</div> : (toys.length > 0 ? toys.map(t => (
            <a key={t.id} href={t.marketplace || '#'} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
              <img src={t.photo || `https://picsum.photos/seed/${t.id}/40/40`} alt={t.name} className="w-10 h-10 rounded-md object-cover" />
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-gray-500">{t.code}</div>
              </div>
            </a>
          )) : <div className="text-center text-gray-500">Нет игрушек</div>)}
        </div>
        <div className="mt-4">
          <button className="btn-primary px-4 py-2 rounded-md" onClick={() => setOpenAdd(true)}>Добавить игрушку</button>
        </div>
      </div>

      <div className="md:col-span-2 space-y-4">
        <SimpleBarChart data={statsData} />

        <div className="card p-4">
          <h3 className="font-semibold mb-3">Таблица игрушек</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-gray-600">
                  <th className="p-2">Название</th>
                  <th className="p-2">Код</th>
                  <th className="p-2">Схема</th>
                  <th className="p-2">Опубликован</th>
                  <th className="p-2">Действия</th>
                </tr>
              </thead>
              <tbody>
                {toys.length > 0 ? toys.map(t => (
                  <tr key={t.id} className="border-t">
                    <td className="p-2">{t.name}</td>
                    <td className="p-2">{t.code}</td>
                    <td className="p-2">{t.has_schema ? 'Да' : 'Нет'}</td>
                    <td className="p-2">{t.published ? '✔' : '✕'}</td>
     <td className="p-2">
  <div className="flex gap-2">
    <button
      className="px-3 py-1 border rounded-md"
      onClick={() => navigate(`/editor/${t.code}`)}
    >
      Добавить/Редактировать схему
    </button>

    <button
      className="px-3 py-1 border rounded-md"
      onClick={() => navigator.clipboard.writeText(t.marketplace || '')}
    >
      Копировать ссылку
    </button>

    <button
      className={`px-3 py-1 border rounded-md ${!t.has_schema ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={!t.has_schema || t.published}
      onClick={async () => {
        if (!t.has_schema || t.published) return;
        try {
          await fetch(`http://localhost:5000/api/toys/${t.id}/publish`, { method: 'POST' });
          fetchToys(); // обновляем список после публикации
        } catch (err) {
          console.error(err);
          alert('Ошибка при публикации игрушки');
        }
      }}
    >
      Опубликовать
    </button>
  </div>
</td>

                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-gray-500">Нет игрушек</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <div>
          <h3 className="text-lg font-semibold mb-3">Добавить новую игрушку</h3>
          <form onSubmit={onAddToy} className="space-y-3">
            <div>
              <label className="text-sm text-gray-600">Название</label>
              <input className="w-full p-2 border rounded-md" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="text-sm text-gray-600">Код</label>
              <input className="w-full p-2 border rounded-md" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} required />
            </div>
            <div>
              <label className="text-sm text-gray-600">Фото (URL)</label>
              <input className="w-full p-2 border rounded-md" value={form.photo} onChange={e => setForm({ ...form, photo: e.target.value })} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Marketplace URL</label>
              <input className="w-full p-2 border rounded-md" value={form.marketplace} onChange={e => setForm({ ...form, marketplace: e.target.value })} />
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} /> Опубликован</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.has_schema} onChange={e => setForm({ ...form, has_schema: e.target.checked })} /> Есть схема</label>
            </div>
            <div className="flex gap-2">
              <button className="btn-primary px-4 py-2 rounded-md">Добавить</button>
              <button type="button" className="px-4 py-2 border rounded-md" onClick={() => setOpenAdd(false)}>Отмена</button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}
