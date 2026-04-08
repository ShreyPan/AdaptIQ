import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PostLoginWelcomeOverlay from './PostLoginWelcomeOverlay';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [welcomeVisible, setWelcomeVisible] = useState(false);

  return (
    <div className="min-h-screen bg-surface-600">
      <PostLoginWelcomeOverlay onVisibilityChange={setWelcomeVisible} />
      {!welcomeVisible && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      <div className={`${welcomeVisible ? '' : 'lg:pl-64'} transition-[padding] duration-300`}>
        {!welcomeVisible && <Topbar onMenuToggle={() => setSidebarOpen(true)} />}
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
