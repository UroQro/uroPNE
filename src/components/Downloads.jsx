import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { downloadCSV } from '../utils';
import { UNITS } from '../constants';
import { FileSpreadsheet, Database } from 'lucide-react';

export default function Downloads() {
  const exportData = async (unitName = null) => {
    const snap = await getDocs(collection(db, "pne_patients"));
    let data = snap.docs.map(d => d.data());
    if (unitName) data = data.filter(p => p.unit === unitName);

    const headers = ["Unidad", "Iniciales", "Expediente", "Sexo", "Edad", "HT_Clase", "DM", "Bacteria1", "Abx_Sensibles", "Manejo_Inicial", "Manejo_Adicional", "Cr_Diag", "Cr_Seguimiento"];
    const rows = data.map(p => [
      p.unit, p.initials, p.expediente, p.sex, p.age, p.htClass, p.isDiabetic, 
      p.cultivo1, (p.sens1 || []).join("|"), p.tratamientoInicial, p.tratamientoAdicional, p.crDiag, p.crFollow
    ]);

    downloadCSV(rows, headers, unitName ? `PNE_${unitName}.csv` : "PNE_Base_Global.csv");
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border-t-8 border-green-500 text-center">
        <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Database size={32} className="text-green-600"/>
        </div>
        <h2 className="text-xl font-black mb-2 uppercase">Gestión de Datos</h2>
        <p className="text-xs text-gray-500 mb-8 font-bold uppercase tracking-tight">Exportación compatible con Excel, SPSS y R</p>
        
        <div className="space-y-4">
          <button onClick={() => exportData()} className="w-full bg-black text-white py-5 rounded-2xl font-black shadow-lg hover:bg-gray-900 active:scale-95 transition flex items-center justify-center gap-2">
            <FileSpreadsheet size={20}/> DESCARGAR BASE GLOBAL
          </button>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {UNITS.map(u => (
              <button key={u} onClick={() => exportData(u)} className="p-3 text-[10px] font-black border-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 uppercase tracking-tighter">
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
