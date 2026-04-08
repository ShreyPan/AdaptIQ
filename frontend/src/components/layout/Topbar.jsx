import useAuthStore from '../../store/authStore';

export default function Topbar({ onMenuToggle }) {
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-20 h-16 bg-surface-500/60 backdrop-blur-xl border-b border-surface-200/20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-surface-50/60 hover:text-surface-50 hover:bg-surface-400/50 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <div>
          <h1 className="text-sm font-medium text-surface-50/50">
            {getGreeting()},
          </h1>
          <p className="text-base font-semibold text-surface-50">
            {user?.name || 'Athlete'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-sm font-bold text-white uppercase shadow-lg shadow-brand-500/20">
          {user?.name?.charAt(0) || 'A'}
        </div>
      </div>
    </header>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
