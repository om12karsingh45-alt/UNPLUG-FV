import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Database, PlusCircle, CheckCircle, AlertCircle } from 'lucide-react';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [formData, setFormData] = useState({
    id: '', name: '', rentMultiplier: 1.0, baseCommuteMins: 30, description: ''
  });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    if (password === 'admin123') setIsAuthenticated(true);
    else alert('Incorrect password');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus('saving');
      setError('');
      await addDoc(collection(db, 'mumbai_areas'), {
        id: formData.id,
        name: formData.name,
        rentMultiplier: Number(formData.rentMultiplier),
        baseCommuteMins: Number(formData.baseCommuteMins),
        description: formData.description
      });
      setStatus('success');
      setFormData({ id: '', name: '', rentMultiplier: 1.0, baseCommuteMins: 30, description: '' });
      setTimeout(() => setStatus(''), 3000);
    } catch(err) {
      setError("Error saving to Firestore. Ensure API Keys are in .env! " + err.message);
      setStatus('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {!isAuthenticated ? (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 max-w-sm w-full border border-white/50 dark:border-slate-800/50 text-center animate-fade-in-up">
          <Database className="w-12 h-12 mx-auto text-indigo-500 mb-4" />
          <h2 className="text-2xl font-bold dark:text-white mb-2">Admin Access</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Restricted to authorized personnel.</p>
          <form onSubmit={handleAuth}>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white mb-4 outline-none text-center" placeholder="Password" />
            <button type="submit" className="w-full bg-indigo-500 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors">Authenticate</button>
          </form>
        </div>
      ) : (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-lg border border-white/50 dark:border-slate-800/50 p-8 animate-fade-in-up">
        
        <div className="text-center mb-8">
          <Database className="w-12 h-12 mx-auto text-indigo-500 mb-4" />
          <h2 className="text-2xl font-bold dark:text-white">Firestore Admin</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Add Mumbai geo-data to your live database.</p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/40 text-red-500 p-4 rounded-xl mb-6 text-sm font-bold flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" /> {error}
          </div>
        )}
        
        {status === 'success' && (
          <div className="bg-green-50 dark:bg-green-900/40 text-green-600 p-4 rounded-xl mb-6 text-sm font-bold flex items-center gap-2">
            <CheckCircle className="w-5 h-5 shrink-0" /> Location fully synced to Cloud!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Area ID (e.g. juhu)</label>
              <input type="text" required className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                value={formData.id} onChange={e => setFormData({...formData, id: e.target.value.toLowerCase()})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Display Name (e.g. Juhu)</label>
              <input type="text" required className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Rent Multiplier (1.0 = avg)</label>
              <input type="number" step="0.1" required className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                value={formData.rentMultiplier} onChange={e => setFormData({...formData, rentMultiplier: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Base Commute (Mins)</label>
              <input type="number" required className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                value={formData.baseCommuteMins} onChange={e => setFormData({...formData, baseCommuteMins: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Vibe Description</label>
            <input type="text" required className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          
          <button disabled={status === 'saving'} className="w-full bg-indigo-500 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2 mt-4">
            <PlusCircle className="w-5 h-5"/> {status === 'saving' ? 'Pushing to Cloud...' : 'Add Area to Database'}
          </button>
        </form>

      </div>
      )}
    </div>
  );
}
