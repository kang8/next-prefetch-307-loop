import Link from 'next/link';

// Links that share the [...slug] route. `/old/a` and `/old/b` are legacy slugs
// that the page redirects to their new location.
const links = ['/docs/one', '/docs/two', '/docs/three', '/old/a', '/old/b'];

export default function Home() {
  return (
    <ul>
      {links.map((href) => (
        <li key={href}>
          <Link href={href}>{href}</Link>
        </li>
      ))}
    </ul>
  );
}
