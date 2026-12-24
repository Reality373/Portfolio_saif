import s from '@/components/work/Also.module.css';

const SMALL: { name: string; line: string; href?: string }[] = [
  { name: 'ChainPilot', line: 'A one-day team hackathon build where an agent carries out crypto tasks.' },
  { name: 'Floating Translator', line: 'A browser add-on that reads words in a picture on screen and translates them.', href: 'https://github.com/Reality373/FloatingTranslator' },
  { name: 'CMT AutoFiller', line: 'Fills in conference paper forms from saved details.', href: 'https://github.com/Reality373/cmt_autofiller' },
  { name: 'Jewellery billing', line: 'Offline billing for one jewellery shop, on Windows.' },
  { name: 'Fedora setup', line: 'My keyboard-first Linux desktop, on a shell that others wrote.', href: 'https://github.com/Reality373/fedora-hyprland' },
];

export default function Also() {
  return (
    <div className={s.also}>
      <h3 className="big">Also built</h3>
      <ul>
        {SMALL.map((p) => (
          <li key={p.name}>
            {p.href ? <a href={p.href}><b>{p.name}</b></a> : <b>{p.name}</b>} {p.line}
          </li>
        ))}
      </ul>
    </div>
  );
}
