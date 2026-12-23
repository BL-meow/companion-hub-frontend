import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    textDecoration: isActive ? 'underline' : 'none',
  });

  return (
    <div className="layout">
      <header>
        <nav className="nav">
          <span className="brand">Companion Hub</span>
          <div className="nav-links">
            <NavLink to="/companions" style={navLinkStyle}>
              My Companions
            </NavLink>
            <NavLink to="/profile" style={navLinkStyle}>
              Profile
            </NavLink>
            <NavLink to="/login" style={navLinkStyle}>
              Log Out
            </NavLink>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;