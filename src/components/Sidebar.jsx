
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Wallet,
  Info,
  GraduationCap
} from 'lucide-react';

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Attendance', path: '/attendance', icon: ClipboardCheck },
    { name: 'Fees', path: '/fees', icon: Wallet },
    { name: 'About / Contact', path: '/about', icon: Info }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={27} />
        </div>
        <div>
          <h2>EduManage</h2>
          <span>Tuition Management</span>
        </div>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <GraduationCap size={22} />
        <p>Learn Today,<br />Lead Tomorrow!</p>
      </div>
    </aside>
  );
}

export default Sidebar;
