import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { HT_CLASSES, UNITS } from '../constants';

export default function Statistics() {
  const [patients, setPatients] = useState([]);
  const [unit, setUnit] = useState('');

  useEffect(() => {
    return onSnapshot(collection(db, "pne_patients"), snap => setPatients(snap.docs.map(d => d.data())));
  }, []);

  const filtered = patients.filter(p => !unit || p.unit === unit);
  const total = filtered.length;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Filtrar Análisis</label>
        <select className="w-full p-3 border rounded-xl dark:bg-slate-700 font-bold" value={unit} onChange={e=>setUnit(e.target.value)}>
          <option value="">CONSOLIDADO GLOBAL</option>
          {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>

      <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl shadow-blue-500/30 text-center">
        <p className="text-xs uppercase font-black tracking-widest opacity-80 mb-1">Muestra Actual (N)</p>
        <h2 className="text-6xl font-black">{total}</h2>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm space-y-6">
        <h3 className="text-xs font-black uppercase border-b pb-2 tracking-tighter">Frecuencia por Clasificación Huang & Tseng</h3>
        {HT_CLASSES.map(clase => {
          const n = filtered.filter(p => p.htClass === clase).length;
          const pct = total > 0 ? ((n / total) * 100).toFixed(1) : 0;
          return (
            <div key={clase} className="space-y-2">
              <div className="flex justify-between text-xs font-black uppercase">
                <span>Clase {clase}</span>
                <span className="text-blue-600">n={n} ({pct}%)</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-slate-700 h-4 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-1000 ease-out" style={{width: `${pct}%`}}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
