// STORE
import { useScrollStore } from '../../store/scrollStore';

const MenuItems = [
  { name: 'HOME', id: 1 },
  { name: `WHAT'S RESERVE`, id: 2 },
  { name: 'EXTRACTION', id: 3 },
  { name: 'COFFEE', id: 4 },
  { name: 'LOACTION', id: 5 },
];

const Header = () => {
  const useScrollEffect = useScrollStore((state) => state.useScrollEffect);
  const onhandleScrollSection = (id: number) => {
    const targetElement = document.getElementById(`focus_${id}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <header className="fixed">
      <nav className={!useScrollEffect ? 'active' : ''}>
        <ul className="flex flex_jc_sb">
          {MenuItems.map((item, index) => (
            <li key={index} className="flex flex_ai_c">
              <span
                className="flex_ai_c cursor_p"
                tabIndex={0}
                onClick={() => onhandleScrollSection(item.id)}
                onKeyDown={(e) => e.key === 'Enter' && onhandleScrollSection(item.id)}
              >
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
