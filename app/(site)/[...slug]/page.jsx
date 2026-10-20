import { redirect } from 'next/navigation';

export const REDIRECTS = { '/old/a': '/docs/one', '/old/b': '/docs/two' };

export function generateStaticParams() {
  return ['one', 'two', 'three'].map((name) => ({ slug: ['docs', name] }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  if (REDIRECTS[path]) {
    redirect(REDIRECTS[path]);
  }
  return <h1>{path}</h1>;
}
