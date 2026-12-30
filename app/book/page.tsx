'use client';
import { useState } from 'react';

export default function Book() {
  const [done, setDone] = useState(false);
  if (done) return <div className="bg-indigo-50 p-6 rounded">Cerere trimisă. Un medic te va contacta în maxim 4 ore.</div>;

  return (
    <form className="bg-white p-6 rounded shadow" onSubmit={e => { e.preventDefault(); setDone(true); }}>
      <h2 className="text-xl font-bold mb-4">Solicită consultație</h2>
      <input required placeholder="Nume" className="w-full border p-2 mb-3 rounded" />
      <input required placeholder="Telefon" className="w-full border p-2 mb-3 rounded" />
      <select className="w-full border p-2 mb-3 rounded">
        <option>Medicină de familie</option>
        <option>Diabet / Nutriție</option>
        <option>Cardiologie</option>
        <option>Psihologie</option>
        <option>Altă specialitate</option>
      </select>
      <input placeholder="Preferință oră" className="w-full border p-2 mb-4 rounded" />
      <button className="w-full bg-indigo-600 text-white py-2 rounded">Trimite</button>
    </form>
  );
}
