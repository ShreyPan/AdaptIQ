import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { toast } from '../components/ui/Toast';
import {
  FITNESS_GOALS,
  EXPERIENCE_LEVELS,
  EQUIPMENT_OPTIONS,
  DAYS_PER_WEEK,
} from '../utils/constants';

export default function Onboarding() {
  const navigate = useNavigate();
  const setProfile = useAuthStore((s) => s.setProfile);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    age: '',
    weight: '',
    height: '',
    fitnessGoal: '',
    experienceLevel: '',
    daysPerWeek: 4,
    equipmentAccess: [],
  });

  const mutation = useMutation({
    mutationFn: (data) => api.put('/api/users/me/profile', data).then((r) => r.data),
    onSuccess: (data) => {
      setProfile(data.profile);
      toast.success('Profile set up! Welcome to AdaptIQ.');
      navigate('/dashboard');
    },
    onError: () => toast.error('Failed to save profile'),
  });

  const toggleEquipment = (item) => {
    setForm((prev) => ({
      ...prev,
      equipmentAccess: prev.equipmentAccess.includes(item)
        ? prev.equipmentAccess.filter((e) => e !== item)
        : [...prev.equipmentAccess, item],
    }));
  };

  const steps = [
    // Step 0: Body stats
    <div key="body" className="space-y-5 animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-surface-50">About you</h2>
        <p className="text-surface-50/50 text-sm mt-1">Help us personalize your training</p>
      </div>
      <Input
        label="Age"
        type="number"
        placeholder="25"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Weight (kg)"
          type="number"
          placeholder="75"
          value={form.weight}
          onChange={(e) => setForm({ ...form, weight: e.target.value })}
        />
        <Input
          label="Height (cm)"
          type="number"
          placeholder="175"
          value={form.height}
          onChange={(e) => setForm({ ...form, height: e.target.value })}
        />
      </div>
    </div>,

    // Step 1: Fitness goal
    <div key="goal" className="space-y-4 animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-surface-50">What&apos;s your goal?</h2>
        <p className="text-surface-50/50 text-sm mt-1">We&apos;ll tailor your programming</p>
      </div>
      {FITNESS_GOALS.map((g) => (
        <button
          key={g.value}
          type="button"
          onClick={() => setForm({ ...form, fitnessGoal: g.value })}
          className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer ${
            form.fitnessGoal === g.value
              ? 'border-brand-500 bg-brand-500/10 text-brand-300'
              : 'border-surface-200/30 bg-surface-400/30 text-surface-50/70 hover:border-surface-200/50 hover:bg-surface-400/50'
          }`}
        >
          <span className="font-medium">{g.label}</span>
        </button>
      ))}
    </div>,

    // Step 2: Experience
    <div key="exp" className="space-y-4 animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-surface-50">Experience level</h2>
        <p className="text-surface-50/50 text-sm mt-1">So we start at the right intensity</p>
      </div>
      {EXPERIENCE_LEVELS.map((l) => (
        <button
          key={l.value}
          type="button"
          onClick={() => setForm({ ...form, experienceLevel: l.value })}
          className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer ${
            form.experienceLevel === l.value
              ? 'border-brand-500 bg-brand-500/10 text-brand-300'
              : 'border-surface-200/30 bg-surface-400/30 text-surface-50/70 hover:border-surface-200/50 hover:bg-surface-400/50'
          }`}
        >
          <span className="font-medium">{l.label}</span>
          <span className="block text-sm opacity-60 mt-0.5">{l.desc}</span>
        </button>
      ))}
    </div>,

    // Step 3: Schedule & Equipment
    <div key="schedule" className="space-y-6 animate-slide-up">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-surface-50">Training setup</h2>
        <p className="text-surface-50/50 text-sm mt-1">Days per week &amp; available equipment</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-50/80 mb-3">Days per week</label>
        <div className="flex gap-2">
          {DAYS_PER_WEEK.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setForm({ ...form, daysPerWeek: d })}
              className={`flex-1 py-3 rounded-xl border font-semibold text-lg transition-all duration-200 cursor-pointer ${
                form.daysPerWeek === d
                  ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                  : 'border-surface-200/30 bg-surface-400/30 text-surface-50/50 hover:border-surface-200/50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-50/80 mb-3">Equipment access</label>
        <div className="flex flex-wrap gap-2">
          {EQUIPMENT_OPTIONS.map((eq) => (
            <button
              key={eq}
              type="button"
              onClick={() => toggleEquipment(eq)}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 cursor-pointer capitalize ${
                form.equipmentAccess.includes(eq)
                  ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                  : 'border-surface-200/30 bg-surface-400/30 text-surface-50/50 hover:border-surface-200/50'
              }`}
            >
              {eq}
            </button>
          ))}
        </div>
      </div>
    </div>,
  ];

  const isLastStep = step === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      const payload = {
        age: parseInt(form.age) || null,
        weight: parseFloat(form.weight) || null,
        height: parseFloat(form.height) || null,
        fitnessGoal: form.fitnessGoal || null,
        experienceLevel: form.experienceLevel || null,
        daysPerWeek: form.daysPerWeek,
        equipmentAccess: form.equipmentAccess,
      };
      mutation.mutate(payload);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="min-h-screen bg-surface-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i <= step ? 'bg-brand-500' : 'bg-surface-300/40'
              }`}
            />
          ))}
        </div>

        <div className="bg-surface-400/40 border border-surface-200/30 rounded-2xl p-8 backdrop-blur-sm">
          {steps[step]}

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1"
              size="lg"
              loading={mutation.isPending}
            >
              {isLastStep ? 'Complete Setup' : 'Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
