import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { City } from '../../types/weather';

interface LayoutProps {
  children: React.ReactNode;
  activeView: 'dashboard' | 'favorites' | 'detailed';
  onViewChange: (view: 'dashboard' | 'favorites') => void;
  onSearchClick: () => void;
  onSettingsClick: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onCitySelect: (city: City) => void;
  selectedCityId?: string | null;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeView,
  onViewChange,
  onSearchClick,
  onSettingsClick,
  onRefresh,
  isRefreshing,
  onCitySelect,
  selectedCityId,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close sidebar on route change for mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [activeView, isMobile]);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onSearchClick();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchClick]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header
        onSearchClick={onSearchClick}
        onSettingsClick={onSettingsClick}
        onRefresh={onRefresh}
        isRefreshing={isRefreshing}
        onMenuClick={() => setSidebarOpen(true)}
        isMobile={isMobile}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeView={activeView}
          onViewChange={onViewChange}
          onCitySelect={onCitySelect}
          selectedCityId={selectedCityId}
          isMobile={isMobile}
        />

        <main
          style={{
            flex: 1,
            overflow: 'auto',
            padding: isMobile ? '1rem' : '1.5rem',
          }}
        >
          <div
            style={{
              maxWidth: 'var(--content-max-width)',
              margin: '0 auto',
            }}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;