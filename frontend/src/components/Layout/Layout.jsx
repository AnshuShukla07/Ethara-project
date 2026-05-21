import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  /* ── ALL EXISTING LOGIC UNTOUCHED ── */
  const [sidebarOpen, setSidebarOpen] = useState(false);
  /* ── END EXISTING LOGIC ── */

  return (
    <div className="flex h-screen overflow-hidden bg-[#030712]">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden min-w-0 relative">
        {/* Glow blobs on dashboard background */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none select-none z-0" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyber-cyan/5 rounded-full blur-[120px] pointer-events-none select-none z-0" />

        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-transparent z-10 relative">
          {/* subtle page background texture */}
          <div className="pointer-events-none fixed inset-0 opacity-[0.015]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
