import { useEffect, useState } from "react";

export default function RankPlayground() {
  const [classItems, setClassItems] = useState([]);
  const [dateItems, setDateItems] = useState([]);

  useEffect(() => {
    fetch("/api/ranks/class?category=LN&limit=8")
      .then(r => r.json())
      .then(data => setClassItems(data.items || []))
      .catch(console.error);

    fetch("/api/ranks/date?period=weekly&limit=8")
      .then(r => r.json())
      .then(data => setDateItems(data.items || []))
      .catch(console.error);
  }, []);

  return (
    <div className="p-6 space-y-8">
      <section>
        <h2 className="text-xl font-bold">類別榜（LN）</h2>
        <ul className="grid grid-cols-4 gap-4">
          {classItems.map(b => (
            <li key={b.id} className="border rounded-lg p-3">
              <img src={b.coverUrl} alt={b.title} className="w-full h-40 object-cover rounded" />
              <div className="mt-2 font-semibold line-clamp-2">{b.title}</div>
              <div className="text-sm text-gray-500 line-clamp-1">{b.authors}</div>
              <div className="mt-1 font-bold">NT$ {Number(b.price).toFixed(2)}</div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold">日期榜（weekly）</h2>
        <ul className="grid grid-cols-4 gap-4">
          {dateItems.map(b => (
            <li key={b.id} className="border rounded-lg p-3">
              <img src={b.coverUrl} alt={b.title} className="w-full h-40 object-cover rounded" />
              <div className="mt-2 font-semibold line-clamp-2">{b.title}</div>
              <div className="text-sm text-gray-500 line-clamp-1">{b.authors}</div>
              <div className="mt-1 font-bold">NT$ {Number(b.price).toFixed(2)}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
