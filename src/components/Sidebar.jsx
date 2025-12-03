import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClass = ({ isActive }) =>
    isActive ? "font-bold text-blue-600" : "text-gray-700";

  return (
    <div className="sidebar w-60 bg-white shadow-md p-4">
      <h2 className="logo text-2xl font-bold mb-6">StudyApp</h2>

      <ul className="space-y-3">
        <li>
          <NavLink to="/" className={linkClass}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/simple-form" className={linkClass}>
            Simple Form
          </NavLink>
        </li>

        <li>
          <NavLink to="/subjects" className={linkClass}>
            Subjects
          </NavLink>
        </li>
        <li>
          <NavLink to="/sessions" className={linkClass}>
            Study Sessions
          </NavLink>
        </li>
        <li>
          <NavLink to="/habits" className={linkClass}>
            Habits
          </NavLink>
        </li>
        <li>
          <NavLink to="/analytics" className={linkClass}>
            Analytics
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
