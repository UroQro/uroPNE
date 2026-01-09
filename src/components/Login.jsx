import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login() {
  const [isReg, setIsReg] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [master, setMaster] = useState('');
  const [error, setError] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isReg && master !== 'huang123') return setError("Clave maestra incorrecta");
    try {
      if (isReg) await createUserWithEmailAndPassword(auth, email, pass);
      else await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) { setError("Error de autenticación o usuario no existe"); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm">
        <h1 className="text-2xl font-black text-center mb-6">PNE Research</h1>
        {error && <p className="text-red-500 text-xs mb-4 text-center font-bold bg-red-50 p-2 rounded">{error}</p>}
        <form onSubmit={handleAuth} className="space-y-4">
          <input className="w-full p-3 border rounded-xl" type="email" placeholder="Correo" onChange={e=>setEmail(e.target.value)} required />
          <input className="w-full p-3 border rounded-xl" type="password" placeholder="Contraseña" onChange={e=>setPass(e.target.value)} required />
          {isReg && <input className="w-full p-3 border-2 border-blue-500 rounded-xl" type="password" placeholder="Clave Maestra (huang123)" onChange={e=>setMaster(e.target.value)} required />}
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">{isReg ? 'Registrar' : 'Entrar'}</button>
        </form>
        <button onClick={() => setIsReg(!isReg)} className="w-full mt-4 text-xs text-blue-600 font-bold uppercase tracking-widest">{isReg ? '← Regresar al Login' : 'Generar usuario nuevo'}</button>
      </div>
    </div>
  );
}
