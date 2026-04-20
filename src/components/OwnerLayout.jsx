import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  Home, Wrench, ClipboardList, FileText, Package, DollarSign,
  Shield, Bell, Star, User, LogOut, Menu, ChevronDown, X
} from 'lucide-react';

const OwnerLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/overview', name: 'الرئيسية', icon: <Home size={20} /> },
    { path: '/equipment', name: 'معداتي', icon: <Wrench size={20} /> },
    { path: '/requests', name: 'الطلبات الواردة', icon: <ClipboardList size={20} />, badge: 3 },
    { path: '/contracts', name: 'عقودي', icon: <FileText size={20} /> },
    { path: '/delivery', name: 'التسليم والإرجاع', icon: <Package size={20} /> },
    { path: '/earnings', name: 'الأرباح', icon: <DollarSign size={20} /> },
    { path: '/insurance', name: 'التأمينات', icon: <Shield size={20} /> },
    { path: '/notifications', name: 'الإشعارات', icon: <Bell size={20} />, badge: 5, badgeRed: true },
    { path: '/reviews', name: 'تقييماتي', icon: <Star size={20} /> },
    { path: '/profile', name: 'ملفي الشخصي', icon: <User size={20} /> },
  ];

  const bottomNavItems = [
    { path: '/overview', name: 'الرئيسية', icon: <Home size={20} /> },
    { path: '/equipment', name: 'معداتي', icon: <Wrench size={20} /> },
    { path: '/requests', name: 'الطلبات', icon: <ClipboardList size={20} /> },
    { path: '/earnings', name: 'الأرباح', icon: <DollarSign size={20} /> },
    { path: '/profile', name: 'حسابي', icon: <User size={20} /> },
  ];

  const getPageTitle = () => {
    const item = navItems.find((i) => location.pathname.startsWith(i.path));
    return item ? item.name : 'الرئيسية';
  };

  return (
    <div className="owner-layout">
      {/* Mobile Drawer Overlay */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`owner-sidebar ${isSidebarOpen ? 'drawer-open' : ''}`}>
        <div className="owner-sidebar-header">
          <h2 style={{ margin: 0 }}>منصة التأجير</h2>
          <div className="owner-profile-summary">
            <div className="owner-profile-pic">
              <img src="https://i.pravatar.cc/150?img=11" alt="Owner" style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}}/>
            </div>
            <h3 style={{ margin: '8px 0 2px', fontSize: '16px' }}>أحمد المؤجر</h3>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
              🏪 متجر المعدات
            </span>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: 4 }}>
              📍 صنعاء | مؤجر <span style={{color: 'var(--color-completed)'}}>✅</span>
            </span>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: 4 }}>⭐ 4.8 | 102 عملية</span>
          </div>
        </div>

        <div className="owner-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `owner-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setIsSidebarOpen(false)}
            >
              {item.icon}
              <span>{item.name}</span>
              {item.badge && (
                <span className={`owner-nav-badge ${item.badgeRed ? 'owner-nav-badge-red' : ''}`}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div style={{ padding: '16px', borderTop: '1px solid var(--color-border)' }}>
          <button className="owner-nav-item" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-disputed)', fontFamily: 'inherit', fontSize: 14 }}>
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="owner-main">
        {/* Topbar */}
        <div className="owner-topbar">
          <div className="owner-topbar-right">
            <button
              className="mobile-menu-btn"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label="القائمة"
            >
              <Menu size={24} />
            </button>
            <h3 className="owner-topbar-title">{getPageTitle()}</h3>
          </div>

          <div className="owner-topbar-left">
            <NavLink to="/notifications" style={{ position: 'relative', color: 'var(--color-text-muted)' }}>
              <Bell size={22} />
              <span className="topbar-notification-badge">5</span>
            </NavLink>
            <div
              className="topbar-profile"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" />
              <span>أحمد</span>
              <ChevronDown size={16} />
              {isProfileOpen && (
                <div className="topbar-dropdown">
                  <NavLink to="/profile" className="topbar-dropdown-item" onClick={() => setIsProfileOpen(false)}>
                    <User size={16} /> ملفي الشخصي
                  </NavLink>
                  <div className="topbar-dropdown-item" style={{color: 'var(--color-disputed)'}}>
                    <LogOut size={16} /> تسجيل الخروج
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="owner-content">
          <Outlet />
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-nav">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default OwnerLayout;
