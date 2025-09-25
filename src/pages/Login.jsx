import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();
  const { show } = useToast();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert('Please enter email');
    login(email);
    show('Logged in successfully', 'success');
    navigate('/calendar');
  };

  return (
    <div className="min-h-[70vh] grid place-items-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm grid gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow">
        <div>
          <h2 className="text-xl font-semibold">Welcome back</h2>
          <p className="text-sm text-gray-500">Sign in to continue</p>
        </div>
        <label className="grid gap-1">
          <span className="text-sm">Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm">Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
        </label>
        <button type="submit" className="mt-1 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">Login</button>
        <p className="text-xs text-gray-500">No backend auth. Your session is stored locally.</p>
      </form>
    </div>
  );
}
