import { useState, useEffect, ReactNode } from 'react';
import { PERSONAL_PASSWORD_HASH, AUTH_STORAGE_KEY } from '../config';
import { LockIcon } from '../icons';

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(AUTH_STORAGE_KEY) === 'true') {
      setAuthed(true);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password || loading) return;
    setLoading(true);
    setError(false);

    const hash = await hashPassword(password);
    if (hash === PERSONAL_PASSWORD_HASH) {
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      setAuthed(true);
    } else {
      setError(true);
      setShake(true);
      setPassword('');
      setTimeout(() => setShake(false), 450);
    }
    setLoading(false);
  }

  if (authed) return <>{children}</>;

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className={`w-full max-w-sm ${shake ? 'animate-shake' : ''}`}>
        {/* Lock icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-site-surface border border-site-border
                         flex items-center justify-center mb-4
                         shadow-[0_0_24px_rgba(59,130,246,0.08)]">
            <LockIcon className="w-6 h-6 text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-white">Personal Area</h2>
          <p className="text-sm text-slate-400 mt-1.5 text-center max-w-xs">
            This section is private. Enter the password to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            placeholder="Password"
            autoFocus
            className={`w-full px-4 py-3 bg-site-surface border rounded-xl text-white
                       placeholder:text-slate-600 outline-none transition-all text-sm
                       focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50
                       ${error
                         ? 'border-red-500/50 bg-red-500/5 focus:ring-red-500/20'
                         : 'border-site-border'
                       }`}
          />
          {error && (
            <p className="text-xs text-red-400 pl-1">Incorrect password. Try again.</p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full py-3 px-4 bg-site-accent hover:bg-blue-500
                      disabled:opacity-40 disabled:cursor-not-allowed
                      text-white text-sm font-semibold rounded-xl transition-all
                      shadow-[0_4px_16px_rgba(59,130,246,0.25)]
                      hover:shadow-[0_4px_20px_rgba(59,130,246,0.4)]"
          >
            {loading ? 'Verifying…' : 'Unlock'}
          </button>
        </form>
      </div>
    </div>
  );
}
