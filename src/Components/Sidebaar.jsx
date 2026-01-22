// import { NavLink } from "react-router-dom";
// import { FiUser } from "react-icons/fi";

// const SidebarItem = ({ title, to }) => {
//   const isProfile = title === "Profile";

//   if (!to) {
//     return (
//       <div className="px-4 py-2 rounded text-gray-600 font-bold">{title}</div>
//     );
//   }

//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `flex items-center gap-2 px-4 py-2 rounded font-bold ${
//           isActive
//             ? "bg-blue-100 text-blue-600"
//             : "text-gray-600 hover:bg-gray-100"
//         }`
//       }
//     >
//       {isProfile && <FiUser size={16} />}
//       {title}
//     </NavLink>
//   );
// };

// const Sidebar = () => {
//   return (
//     <aside className="hidden md:block w-64 bg-white border-r min-h-screen fixed">
//       <nav className="p-4 space-y-1 text-sm">
//         <SidebarItem title="Dashboard" to="/" />
//         <SidebarItem title="Profile" to="/profile" />
//         <SidebarItem title="Accounts" />
//         <SidebarItem title="Lead" />
//         <SidebarItem title="Deal" />
//         <SidebarItem title="Feedback" />
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

import { NavLink } from "react-router-dom";
import { FiUser } from "react-icons/fi";

const SidebarItem = ({ title, to }) => {
  const isProfile = title === "Profile";

  if (!to) {
    return <div className="px-4 py-2 text-gray-600 font-semibold">{title}</div>;
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-md ${
          isActive
            ? "bg-blue-100 text-blue-600"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      {isProfile && <FiUser size={16} />}
      {title}
    </NavLink>
  );
};

const Sidebar = () => {
  return (
    <aside className=" md:block fixed left-0 top-0 w-64 h-screen bg-white border-r">
      <nav className="p-4 space-y-1 text-sm">
        <SidebarItem title="Dashboard" to="/" />
        <SidebarItem title="Profile" to="/profile" />
        <SidebarItem title="Accounts" />
        <SidebarItem title="Lead" />
        <SidebarItem title="Deal" />
        <SidebarItem title="Feedback" />
      </nav>
    </aside>
  );
};

export default Sidebar;
