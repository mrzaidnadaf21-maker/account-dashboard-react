import { useNavigate } from "react-router-dom";
import { FiGrid } from "react-icons/fi";

const ProfileSidebar = ({ active }) => {
  const navigate = useNavigate();
  const items = ["Profile", "Education", "Test result", "Inbox", "My Jobs"];

  return (
    <aside className="w-64 bg-white hidden md:block sticky top-0 h-screen border-r">
      {/* Dashboard Header */}
      <div
        onClick={() => navigate("/")}
        className="h-14 flex items-center gap-2 px-6 font-semibold text-blue-600 cursor-pointer"
      >
        <FiGrid size={18} />
        Dashboard
      </div>

      {/* Menu */}
      <nav className="mt-2">
        {items.map((item) => (
          <div
            key={item}
            className={`mx-4 my-1 px-4 py-2 rounded cursor-pointer text-sm flex items-center gap-2 ${
              active === item
                ? "bg-blue-100 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default ProfileSidebar;
