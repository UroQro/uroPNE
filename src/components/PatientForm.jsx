import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { UNITS, HT_CLASSES, BACTERIA_LIST, ANTIBIOTIC_LIST, TREATMENTS } from '../constants';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

export default function PatientForm({ initialData, onClose }) {
  const [form, setForm] = useState(initialData || {
    unit: 'H. Metropolitano', initials: '', expediente: '', tacDate: '', diagYear: '', sex: 'Mujer', age: '',
    isDiabetic: 'No', hasESRD: 'No', inTRR: 'No', htClass: '1',
    cultivo1: '', sens1: [], abxUsed: [],
    cultivo2: '', sens2: [],
    tratamientoInicial: '', tratamientoAdicional: '', seguimiento: 'Sin manejo adicional',
    reingreso: 'No', crDiag: '', crFollow: '', obs: ''
  });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (initialData?.id) await updateDoc(doc(db, "pne_patients", initialData.id), form);
      else await addDoc(collection(db, "pne_patients"), form);
      onClose();
    } catch (e) { alert("Error al guardar en Firestore"); }
  };

  const inputClass = "w-full p-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition";
  const labelClass = "text-[10px] font-black text-gray-500 uppercase block mb-1 tracking-wider";

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen pb-20 transition-colors">
      <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white dark:bg-slate-900 z-10 shadow-sm">
        <button onClick={onClose} className="flex items-center gap-2 font-bold text-sm"><ArrowLeft size={18}/> CANCELAR</button>
        <div className="flex gap-4">
          {initialData && <button onClick={async () => { if(confirm("¿Eliminar?")) { await deleteDoc(doc(db, "pne_patients", initialData.id)); onClose(); } }} className="text-red-500"><Trash2 size={20}/></button>}
          <button onClick={handleSave} className="bg-blue-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 font-black text-sm shadow-lg shadow-blue-500/30">GUARDAR</button>
        </div>
      </div>

      <form className="p-4 space-y-6 max-w-2xl mx-auto">
        <section className="space-y-4 bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl">
          <h4 className="text-xs font-black text-blue-600 border-b pb-1">IDENTIFICACIÓN</h4>
          <div className="grid grid-cols-2 gap-4">
            <div><label className={labelClass}>Unidad</label><select className={inputClass} value={form.unit} onChange={e=>setForm({...form, unit:e.target.value})}>{UNITS.map(u=><option key={u}>{u}</option>)}</select></div>
            <div><label className={labelClass}>Iniciales</label><input className={inputClass} placeholder="P. Ej. ABC" value={form.initials} onChange={e=>setForm({...form, initials:e.target.value.toUpperCase()})} /></div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div><label className={labelClass}>Expediente</label><input className={inputClass} value={form.expediente} onChange={e=>setForm({...form, expediente:e.target.value})} /></div>
            <div><label className={labelClass}>Edad</label><input type="number" className={inputClass} value={form.age} onChange={e=>setForm({...form, age:e.target.value})} /></div>
            <div><label className={labelClass}>Sexo</label><select className={inputClass} value={form.sex} onChange={e=>setForm({...form, sex:e.target.value})}><option>Mujer</option><option>Hombre</option></select></div>
          </div>
        </section>

        <section className="space-y-4 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/30">
          <h4 className="text-xs font-black text-blue-600 border-b pb-1">CLASIFICACIÓN RADIOLÓGICA (H&T)</h4>
          <select className="w-full p-3 font-black text-lg bg-white dark:bg-slate-700 border-2 border-blue-500 rounded-xl" value={form.htClass} onChange={e=>setForm({...form, htClass:e.target.value})}>
            {HT_CLASSES.map(c=><option key={c} value={c}>CLASE {c}</option>)}
          </select>
        </section>

        <section className="space-y-4 bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl">
          <h4 className="text-xs font-black text-green-600 border-b pb-1">MICROBIOLOGÍA Y SENSIBILIDAD</h4>
          <div><label className={labelClass}>Bacteria Aislada</label><select className={inputClass} value={form.cultivo1} onChange={e=>setForm({...form, cultivo1:e.target.value})}><option value="">- Seleccionar -</option>{BACTERIA_LIST.map(b=><option key={b}>{b}</option>)}</select></div>
          <div className="space-y-2">
            <label className={labelClass}>Antibiograma (Sensibles)</label>
            <div className="grid grid-cols-1 gap-2">
              {[0,1,2].map(i => (
                <select key={i} className={inputClass} value={form.sens1[i] || ''} onChange={e => { let ns = [...form.sens1]; ns[i] = e.target.value; setForm({...form, sens1: ns}); }}>
                  <option value="">Antibiótico {i+1}...</option>
                  {ANTIBIOTIC_LIST.map(a=><option key={a}>{a}</option>)}
                </select>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4 bg-purple-50 dark:bg-purple-900/10 p-4 rounded-2xl border border-purple-100 dark:border-purple-900/30">
          <h4 className="text-xs font-black text-purple-600 border-b pb-1">MANEJO QUIRÚRGICO / MÉDICO</h4>
          <div><label className={labelClass}>Manejo Inicial</label><select className={inputClass} value={form.tratamientoInicial} onChange={e=>setForm({...form, tratamientoInicial:e.target.value})}><option value="">- Seleccionar -</option>{TREATMENTS.map(t=><option key={t}>{t}</option>)}</select></div>
          <div><label className={labelClass}>Manejo Adicional</label><select className={inputClass} value={form.tratamientoAdicional} onChange={e=>setForm({...form, tratamientoAdicional:e.target.value})}><option value="">- Seleccionar -</option>{TREATMENTS.map(t=><option key={t}>{t}</option>)}</select></div>
        </section>

        <section className="space-y-4 p-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className={labelClass}>Cr. Diagnóstico</label><input type="number" step="0.01" className={inputClass} value={form.crDiag} onChange={e=>setForm({...form, crDiag:e.target.value})} /></div>
            <div><label className={labelClass}>Cr. Seguimiento (3-6m)</label><input type="number" step="0.01" className={inputClass} value={form.crFollow} onChange={e=>setForm({...form, crFollow:e.target.value})} /></div>
          </div>
          <div><label className={labelClass}>Observaciones Adicionales</label><textarea className={inputClass} rows="4" value={form.obs} onChange={e=>setForm({...form, obs:e.target.value})}></textarea></div>
        </section>
      </form>
    </div>
  );
}
