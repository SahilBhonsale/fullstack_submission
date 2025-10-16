import { useState } from "react";
import { Home, User, Settings, Info } from "lucide-react";
import SidebarItem from "./sidebaritem";
import "../styles/sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        {isOpen && <h1 className="logo">MyApp</h1>}
        <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>

      <div className="sidebar-items">
        <SidebarItem icon={<Home size={20} />} label="Home" isOpen={isOpen} />
        <SidebarItem
          icon={<User size={20} />}
          label="Profile"
          isOpen={isOpen}
        />
        <SidebarItem
          icon={<Settings size={20} />}
          label="Settings"
          isOpen={isOpen}
        />
        <SidebarItem icon={<Info size={20} />} label="About" isOpen={isOpen} />
      </div>
    </div>
  );
};

export default Sidebar;
