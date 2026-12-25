import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flatlead solo" style={{ background: 'var(--lilac)', minHeight: '100svh' }}>
      <div>
        <h1 className="big">Not found</h1>
        <p className="line">There is no page at this address.</p>
        <p className="line"><Link className="btn" href="/" scroll={false}>Back to home</Link></p>
      </div>
    </section>
  );
}
