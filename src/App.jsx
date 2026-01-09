import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';
import PatientList from './components/PatientList';
import Statistics from './components/Statistics';
import Downloads from './components/Downloads';
import { Users, BarChart3, Download, LogOut } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('list');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); });
    return () => unsub();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center">Cargando...</div>;
  if (!user) return <Login />;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 flex flex-col transition-colors duration-500">
      <header className="bg-black text-white p-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">PNE Research</h1>
          <button onClick={() => signOut(auth)} className="text-xs flex items-center gap-1 opacity-70"><LogOut size={14}/> Salir</button>
        </div>
        <nav className="max-w-4xl mx-auto flex gap-4 mt-4">
          <button onClick={() => setView('list')} className={`flex items-center gap-1 pb-1 border-b-2 transition ${view==='list'?'border-blue-500':'border-transparent text-gray-400'}`}><Users size={18}/> Listado</button>
          <button onClick={() => setView('stats')} className={`flex items-center gap-1 pb-1 border-b-2 transition ${view==='stats'?'border-blue-500':'border-transparent text-gray-400'}`}><BarChart3 size={18}/> Estadística</button>
          <button onClick={() => setView('downloads')} className={`flex items-center gap-1 pb-1 border-b-2 transition ${view==='downloads'?'border-blue-500':'border-transparent text-gray-400'}`}><Download size={18}/> Descargas</button>
        </nav>
      </header>

      <main className="flex-1 p-4 max-w-4xl mx-auto w-full">
        {view === 'list' && <PatientList />}
        {view === 'stats' && <Statistics />}
        {view === 'downloads' && <Downloads />}
      </main>
      <footer className="text-center py-4 text-[10px] text-gray-400 uppercase">v1.1.0 - Firebase Metropne</footer>
    </div>
  );
}
