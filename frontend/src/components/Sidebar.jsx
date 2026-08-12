import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, ShoppingCart, ArrowLeftRight, UserCheck, LogOut, ShieldCheck } from 'lucide-react';

export default function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) return null;

  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', roles: ['ADMIN', 'BASE_COMMANDER', 'LOGISTICS_OFFICER'] },
    { to: '/purchases', icon: ShoppingCart, label: 'Purchases', roles: ['ADMIN', 'LOGISTICS_OFFICER'] },
    { to: '/transfers', icon: ArrowLeftRight, label: 'Transfers', roles: ['ADMIN', 'LOGISTICS_OFFICER'] },
    { to: '/assignments', icon: UserCheck, label: 'Assignments', roles: ['ADMIN', 'BASE_COMMANDER'] },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="mams-sidebar">
      <div className="mams-sidebar-brand">
        <ShieldCheck size={24} /> MAMS Enterprise
      </div>

      <nav className="mams-sidebar-nav">
        {links.map((link) =>
          link.roles.includes(user.role) ? (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `mams-sidebar-link ${isActive ? 'mams-sidebar-link-active' : ''}`
              }
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </NavLink>
          ) : null
        )}
      </nav>

      <div className="mams-sidebar-footer">
        <div className="mams-user-name">{user.username}</div>
        <div className="mams-user-role">{user.role.replace(/_/g, ' ')}</div>
        <button onClick={handleLogout} className="mams-logout-btn">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}