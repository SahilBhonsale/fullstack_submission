import "../styles/sidebarItem.css";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  isOpen: boolean;
}

const SidebarItem = ({ icon, label, isOpen }: SidebarItemProps) => {
  return (
    <div className="sidebar-item">
      <span className="sidebar-icon">{icon}</span>
      {isOpen && <span className="sidebar-label">{label}</span>}
    </div>
  );
};

export default SidebarItem;
