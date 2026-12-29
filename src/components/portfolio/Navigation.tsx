import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/site';
import { goTo } from '@/lib/scroll';

const sections = [
  ['about', 'About'],
  ['research', 'Research'],
  ['projects', 'Projects'],
  ['manufacturing', 'Manufacturing'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > 40);
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < 160);
      setActive(atEnd ? 'contact' : passed[passed.length - 1]?.[0] ?? '');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    goTo(id);
  };

  return (
    <nav className={`nav ${solid || open ? 'solid' : ''}`} aria-label="Main">
      <div className="wrap">
        <button type="button" className="brand" onClick={() => go('hero')}>{profile.name}</button>
        <ul id="nav-list" className={open ? 'open' : ''}>
          {sections.map(([id, label]) => (
            <li key={id}>
              <button type="button" onClick={() => go(id)} aria-current={active === id ? 'true' : undefined}>{label}</button>
            </li>
          ))}
        </ul>
        <button type="button" className="menu" aria-expanded={open} aria-controls="nav-list" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
