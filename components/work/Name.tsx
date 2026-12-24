/** A project's name whose hyphenated words never split over two lines ("Drive-by-" / "wire"). */
export default function Name({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} style={{ display: 'inline', font: 'inherit', whiteSpace: 'nowrap' }}>{part}</span> : part));
}
