import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Search, Settings, LogOut, User, RefreshCw, Menu } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { useAuth } from '../../hooks/useAuth';
import { toggleTemperatureUnit } from '../../store/slices/settingsSlice';

interface HeaderProps {
  onSearchClick: () => void;
  onSettingsClick: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onMenuClick?: () => void;
  isMobile?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onSearchClick, onSettingsClick, onRefresh, isRefreshing, onMenuClick, isMobile }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, signOut } = useAuth();
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header style={{ height: 'var(--header-height)', background: 'rgba(10, 22, 40, 0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-primary)', position: 'sticky', top: 0, zIndex: 'var(--z-sticky)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {isMobile && onMenuClick && (
          <button onClick={onMenuClick} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '0.5rem', display: 'flex' }}>
            <Menu size={24} />
          </button>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #f4b942 0%, #f97316 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Cloud size={22} color="#0a1628" strokeWidth={2.5} />
          </div>
          {!isMobile && (
            <div>
              <h1 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>Weather</h1>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Analytics Dashboard</p>
            </div>
          )}
        </div>
      </div>

      {!isMobile && (
        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={onSearchClick}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.625rem 1rem', background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-lg)', cursor: 'pointer', minWidth: '280px' }}>
          <Search size={18} color="var(--text-tertiary)" />
          <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Search for a city...</span>
          <span style={{ marginLeft: 'auto', padding: '0.25rem 0.5rem', background: 'rgba(107, 155, 212, 0.15)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>⌘K</span>
        </motion.button>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {isMobile && (
          <button onClick={onSearchClick} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '0.625rem', cursor: 'pointer', display: 'flex' }}>
            <Search size={18} color="var(--text-secondary)" />
          </button>
        )}
        <button onClick={() => dispatch(toggleTemperatureUnit())} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '0.5rem 0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: temperatureUnit === 'celsius' ? 600 : 400, color: temperatureUnit === 'celsius' ? 'var(--accent-gold)' : 'var(--text-tertiary)' }}>°C</span>
          <span style={{ color: 'var(--text-tertiary)' }}>/</span>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: temperatureUnit === 'fahrenheit' ? 600 : 400, color: temperatureUnit === 'fahrenheit' ? 'var(--accent-gold)' : 'var(--text-tertiary)' }}>°F</span>
        </button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onRefresh} disabled={isRefreshing}
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '0.625rem', cursor: isRefreshing ? 'not-allowed' : 'pointer', display: 'flex', opacity: isRefreshing ? 0.7 : 1 }}>
          <motion.div animate={isRefreshing ? { rotate: 360 } : {}} transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0, ease: 'linear' }}>
            <RefreshCw size={18} color="var(--text-secondary)" />
          </motion.div>
        </motion.button>
        <button onClick={onSettingsClick} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '0.625rem', cursor: 'pointer', display: 'flex' }}>
          <Settings size={18} color="var(--text-secondary)" />
        </button>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowUserMenu(!showUserMenu)} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-full)', padding: '0.25rem', cursor: 'pointer', display: 'flex' }}>
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy-500) 0%, var(--navy-700) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={16} color="var(--text-primary)" />
              </div>
            )}
          </button>
          <AnimatePresence>
            {showUserMenu && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 1 }} onClick={() => setShowUserMenu(false)} />
                <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  style={{ position: 'absolute', top: '100%', right: 0, marginTop: '0.5rem', background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-lg)', padding: '0.5rem', minWidth: '200px', boxShadow: 'var(--shadow-xl)', zIndex: 2 }}>
                  <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-secondary)', marginBottom: '0.5rem' }}>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name || 'User'}</p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{user?.email}</p>
                  </div>
                  <button onClick={() => { setShowUserMenu(false); signOut(); }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'transparent', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--error)', fontSize: 'var(--text-sm)' }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;