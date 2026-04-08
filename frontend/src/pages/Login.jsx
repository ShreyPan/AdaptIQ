import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useAuth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { toast } from '../components/ui/Toast';
import Antigravity from '../components/ui/Antigravity';

export default function Login() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    loginMutation.mutate(form, {
      onSuccess: () => {
        toast.success('Welcome back!');
        navigate('/dashboard');
      },
      onError: (err) => {
        toast.error(err.response?.data || 'Invalid email or password');
      },
    });
  };

  return (
    <div className="relative min-h-screen bg-surface-600 flex items-center justify-center p-4 overflow-hidden">
      <Antigravity
        count={300}
        magnetRadius={6}
        ringRadius={7}
        waveSpeed={0.4}
        waveAmplitude={1}
        particleSize={1}
        lerpSpeed={0.05}
        color="#2dc3aa"
        autoAnimate
        particleVariance={1}
        rotationSpeed={0}
        depthFactor={1}
        pulseSpeed={3}
        particleShape="capsule"
        fieldStrength={10}
      />

      <div className="pointer-events-none absolute inset-0 bg-radial-[circle_at_top,rgba(45,195,170,0.22),transparent_54%]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-surface-600/35 via-surface-600/12 to-surface-700/70" />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 mb-4 shadow-lg shadow-brand-500/30">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-surface-50">Welcome back</h1>
          <p className="text-surface-50/50 mt-1">Sign in to your AdaptIQ account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-surface-500/78 border border-surface-50/14 rounded-2xl p-8 space-y-5 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.58),0_0_0_1px_rgba(45,195,170,0.14)]">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            showPasswordToggle
          />
          <Button
            type="submit"
            className="w-full"
            size="lg"
            loading={loginMutation.isPending}
          >
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-surface-50/40 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
