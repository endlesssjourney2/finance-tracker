import s from "./Sidebar.module.css";

const Sidebar = () => {
  return (
    <div className={s.sidebar}>
      <h2>Sidebar</h2>
      <nav className={s.navigation}>
        <div>link 1</div>
        <div>link 2</div>
        <div>link 3</div>
        <div>link 4</div>
        <div>link 5</div>
      </nav>
    </div>
  );
};

export default Sidebar;
