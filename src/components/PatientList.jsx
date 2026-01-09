import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import PatientForm from './PatientForm';
import { Search, Plus, Building2 } from 'lucide-react';
import { UNITS } from '../constants';

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState('');
  const [editingPatient, setEditingPatient] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "pne_patients"), orderBy("initials"));
    return onSnapshot(q, (snap) => {
      setPatients(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
  }, []);

  const getCardColor = (ht) => {
    if (["1", "2"].includes(ht)) return "bg-blue-600 text-white shadow-blue-500/20";
    if (["3a", "3b"].includes(ht)) return "bg-green-600 text-white shadow-green-500/20";
    if (ht === "4") return "bg-gray-600 text-white shadow-gray-500/20";
    return "bg-white text-gray-800 border";
  };

  const filtered = patients.filter(p => 
    (p.initials?.toLowerCase().includes(search.toLowerCase()) || p.expediente?.includes(search)) &&
    (!unitFilter || p.unit === unitFilter)
  );

  if (isAdding || editingPatient) return <PatientForm initialData={editingPatient} onClose={() => {setIsAdding(false); setEditingPatient(null);}} />;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18}/>
          <input className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-slate-800" placeholder="Iniciales o expediente..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <select className="p-2 border rounded-lg dark:bg-slate-800 text-xs font-bold" value={unitFilter} onChange={e=>setUnitFilter(e.target.value)}>
          <option value="">Unidad...</option>
          {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map(p => (
          <div key={p.id} onClick={() => setEditingPatient(p)} className={`p-4 rounded-2xl shadow-lg cursor-pointer transform active:scale-95 transition-all ${getCardColor(p.htClass)}`}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-black uppercase">{p.initials}</h3>
                <p className="text-[10px] opacity-80 font-mono">ID: {p.expediente}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black bg-black/30 px-2 py-1 rounded-full uppercase">H&T {p.htClass}</span>
                <p className="text-[9px] mt-2 flex items-center gap-1 justify-end font-bold uppercase"><Building2 size={10}/> {p.unit}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-end border-t border-white/20 pt-2">
               <span className="text-[10px] font-bold opacity-70">Año: {p.diagYear}</span>
               <span className="text-[10px] font-bold opacity-70 italic">{p.tratamientoInicial || 'Sin manejo'}</span>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => setIsAdding(true)} className="fixed bottom-10 right-6 bg-blue-600 text-white p-5 rounded-full shadow-2xl z-50 hover:bg-blue-700 active:scale-90 transition"><Plus size={28}/></button>
    </div>
  );
}
