import SideHeader from "./sideHeader";
import SideUsers from "./SideUsers";
import "./sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <SideHeader />
      <SideUsers />
    </div>
  );
}

export default Sidebar;
