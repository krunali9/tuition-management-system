
import { Bell, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const titles = {
    '/': 'Dashboard',
    '/students': 'Students Management',
    '/attendance': 'Attendance Management',
    '/fees': 'Fees Management',
    '/about': 'About & Contact'
  };

  return (
    <header className="navbar">
      <div>
        <h2>{titles[location.pathname] || 'EduManage'}</h2>
        <p>Welcome back, Admin!</p>
      </div>

      <div className="navbar-right">
        <div className="search-icon">
          <Search size={19} />
        </div>

        <div className="notification">
          <Bell size={20} />
        </div>

        <div className="admin-profile">
          <div className="avatar">A</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
