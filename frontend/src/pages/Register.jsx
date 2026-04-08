import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegister } from '../hooks/useAuth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { toast } from '../components/ui/Toast';
import Antigravity from '../components/ui/Antigravity';

export default function Register() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    registerMutation.mutate(form, {
      onSuccess: () => {
        toast.success('Account created! Let\'s set up your profile.');
        navigate('/onboarding');
      },
      onError: (err) => {
        toast.error(err.response?.data || 'Registration failed');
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
          <h1 className="text-2xl font-bold text-surface-50">Create your account</h1>
          <p className="text-surface-50/50 mt-1">Start your adaptive fitness journey</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-surface-500/78 border border-surface-50/14 rounded-2xl p-8 space-y-5 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.58),0_0_0_1px_rgba(45,195,170,0.14)]">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
          />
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
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            showPasswordToggle
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            showPasswordToggle
          />
          <Button
            type="submit"
            className="w-full"
            size="lg"
            loading={registerMutation.isPending}
          >
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-surface-50/40 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
