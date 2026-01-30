import { useNavigate } from "react-router-dom";

function Sidebar({ menuItems, onSelect }) {
  const navigate = useNavigate();

  const handleClick = (item) => {
    if (item === "Logout") {
      navigate("/");
    } else {
      onSelect(item);
    }
  };

  return (
    <div className="sidebar">
      {menuItems.map((item) => (
        <button key={item} onClick={() => handleClick(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;
