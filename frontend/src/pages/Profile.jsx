import { useState, useEffect } from 'react';
import { useUser } from '../hooks/useUser';
import { useUpdateProfile, useUpdatePassword, useUpdateDetailedProfile } from '../hooks/useUser';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { toast } from '../components/ui/Toast';
import {
  FITNESS_GOALS,
  EXPERIENCE_LEVELS,
  EQUIPMENT_OPTIONS,
  DAYS_PER_WEEK,
} from '../utils/constants';

export default function Profile() {
  const { data: user, isLoading } = useUser();
  const updateProfile = useUpdateProfile();
  const updateDetailedProfile = useUpdateDetailedProfile();
  const updatePassword = useUpdatePassword();

  const [profileForm, setProfileForm] = useState({ name: '', email: '' });
  const [detailedForm, setDetailedForm] = useState({
    age: '',
    weight: '',
    height: '',
    fitnessGoal: '',
    experienceLevel: '',
    daysPerWeek: 4,
    equipmentAccess: [],
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', email: user.email || '' });
      setDetailedForm({
        age: user.profile?.age ?? '',
        weight: user.profile?.weight ?? '',
        height: user.profile?.height ?? '',
        fitnessGoal: user.profile?.fitnessGoal || '',
        experienceLevel: user.profile?.experienceLevel || '',
        daysPerWeek: user.profile?.daysPerWeek || 4,
        equipmentAccess: user.profile?.equipmentAccess || [],
      });
    }
  }, [user]);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!profileForm.name || !profileForm.email) {
      toast.error('Name and email are required');
      return;
    }

    updateProfile.mutate(profileForm, {
      onSuccess: () => toast.success('Profile updated successfully'),
      onError: (err) => toast.error(err.response?.data?.message || 'Failed to update profile'),
    });
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const e_msgs = {};
    if (!passwordForm.currentPassword) e_msgs.currentPassword = 'Current password is required';
    if (!passwordForm.newPassword) e_msgs.newPassword = 'New password is required';
    if (passwordForm.newPassword.length < 6) e_msgs.newPassword = 'Minimum 6 characters';
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) e_msgs.confirmNewPassword = 'Passwords do not match';

    if (Object.keys(e_msgs).length > 0) {
      setErrors(e_msgs);
      return;
    }

    setErrors({});
    updatePassword.mutate({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword
    }, {
      onSuccess: () => {
        toast.success('Password updated successfully');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      },
      onError: (err) => toast.error(err.response?.data?.message || 'Failed to update password'),
    });
  };

  const toggleEquipment = (item) => {
    setDetailedForm((prev) => ({
      ...prev,
      equipmentAccess: prev.equipmentAccess.includes(item)
        ? prev.equipmentAccess.filter((e) => e !== item)
        : [...prev.equipmentAccess, item],
    }));
  };

  const handleDetailedSubmit = (e) => {
    e.preventDefault();

    const payload = {
      age: detailedForm.age === '' ? null : parseInt(detailedForm.age, 10),
      weight: detailedForm.weight === '' ? null : parseFloat(detailedForm.weight),
      height: detailedForm.height === '' ? null : parseFloat(detailedForm.height),
      fitnessGoal: detailedForm.fitnessGoal || null,
      experienceLevel: detailedForm.experienceLevel || null,
      daysPerWeek: detailedForm.daysPerWeek || 4,
      equipmentAccess: detailedForm.equipmentAccess,
    };

    if ((payload.age !== null && Number.isNaN(payload.age))
      || (payload.weight !== null && Number.isNaN(payload.weight))
      || (payload.height !== null && Number.isNaN(payload.height))) {
      toast.error('Please enter valid numeric values for age, weight, and height');
      return;
    }

    updateDetailedProfile.mutate(payload, {
      onSuccess: () => toast.success('Training profile updated successfully'),
      onError: (err) => toast.error(err.response?.data?.message || 'Failed to update training profile'),
    });
  };

  if (isLoading) return <div className="p-8 text-surface-50/50">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-surface-50">Profile Settings</h1>
        <p className="text-surface-50/50 mt-1">Manage your account information and security</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Basic Info */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-surface-50 flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Basic Information
          </h2>
          <Card className="p-6 bg-surface-500/40 border-surface-200/20 backdrop-blur-sm">
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <Input
                label="Full Name"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Your Name"
              />
              <Input
                label="Email Address"
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                placeholder="your@email.com"
              />
              <Button
                type="submit"
                className="w-full"
                loading={updateProfile.isPending}
              >
                Save Changes
              </Button>
            </form>
          </Card>
        </section>

        {/* Security */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-surface-50 flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Security
          </h2>
          <Card className="p-6 bg-surface-500/40 border-surface-200/20 backdrop-blur-sm">
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                error={errors.currentPassword}
                showPasswordToggle
              />
              <div className="h-px bg-surface-200/10 my-2" />
              <Input
                label="New Password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                error={errors.newPassword}
                showPasswordToggle
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={passwordForm.confirmNewPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })}
                error={errors.confirmNewPassword}
                showPasswordToggle
              />
              <Button
                type="submit"
                variant="outline"
                className="w-full"
                loading={updatePassword.isPending}
              >
                Update Password
              </Button>
            </form>
          </Card>
        </section>

        {/* Fitness Profile */}
        <section className="space-y-4 md:col-span-2">
          <h2 className="text-xl font-semibold text-surface-50 flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Fitness Profile
          </h2>
          <Card className="p-6 bg-surface-500/40 border-surface-200/20 backdrop-blur-sm">
            <form onSubmit={handleDetailedSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Age"
                  type="number"
                  min="1"
                  value={detailedForm.age}
                  onChange={(e) => setDetailedForm({ ...detailedForm, age: e.target.value })}
                />
                <Input
                  label="Weight (kg)"
                  type="number"
                  min="0"
                  step="0.1"
                  value={detailedForm.weight}
                  onChange={(e) => setDetailedForm({ ...detailedForm, weight: e.target.value })}
                />
                <Input
                  label="Height (cm)"
                  type="number"
                  min="0"
                  step="0.1"
                  value={detailedForm.height}
                  onChange={(e) => setDetailedForm({ ...detailedForm, height: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-surface-50/80">Fitness Goal</label>
                  <select
                    value={detailedForm.fitnessGoal}
                    onChange={(e) => setDetailedForm({ ...detailedForm, fitnessGoal: e.target.value })}
                    className="w-full px-4 py-2.5 bg-surface-400/50 border border-surface-200/50 rounded-lg text-surface-50 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50"
                  >
                    <option value="" className="bg-surface-500 text-surface-50">Select goal</option>
                    {FITNESS_GOALS.map((goal) => (
                      <option key={goal.value} value={goal.value} className="bg-surface-500 text-surface-50">
                        {goal.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-surface-50/80">Experience Level</label>
                  <select
                    value={detailedForm.experienceLevel}
                    onChange={(e) => setDetailedForm({ ...detailedForm, experienceLevel: e.target.value })}
                    className="w-full px-4 py-2.5 bg-surface-400/50 border border-surface-200/50 rounded-lg text-surface-50 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50"
                  >
                    <option value="" className="bg-surface-500 text-surface-50">Select level</option>
                    {EXPERIENCE_LEVELS.map((level) => (
                      <option key={level.value} value={level.value} className="bg-surface-500 text-surface-50">
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-surface-50/80">Days Per Week</label>
                  <select
                    value={detailedForm.daysPerWeek}
                    onChange={(e) => setDetailedForm({ ...detailedForm, daysPerWeek: parseInt(e.target.value, 10) })}
                    className="w-full px-4 py-2.5 bg-surface-400/50 border border-surface-200/50 rounded-lg text-surface-50 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50"
                  >
                    {DAYS_PER_WEEK.map((day) => (
                      <option key={day} value={day} className="bg-surface-500 text-surface-50">
                        {day} days
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-surface-50/80">Equipment Access</label>
                <div className="flex flex-wrap gap-2">
                  {EQUIPMENT_OPTIONS.map((eq) => (
                    <button
                      key={eq}
                      type="button"
                      onClick={() => toggleEquipment(eq)}
                      className={`px-3 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer capitalize ${detailedForm.equipmentAccess.includes(eq)
                          ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                          : 'border-surface-200/30 bg-surface-400/30 text-surface-50/60 hover:border-surface-200/50'
                        }`}
                    >
                      {eq}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full" loading={updateDetailedProfile.isPending}>
                Save Fitness Profile
              </Button>
            </form>
          </Card>
        </section>
      </div>
    </div>
  );
}
