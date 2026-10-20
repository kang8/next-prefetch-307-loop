// Sits in front of `next start` on :3000 and answers segment prefetches of the
// redirected slugs with a 307, which is what Vercel returns for them in
// production. Everything else is forwarded unchanged.
import http from 'node:http';

const UPSTREAM = 'http://localhost:3000';
const REDIRECTS = { '/old/a': '/docs/one', '/old/b': '/docs/two' };

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, UPSTREAM);
    const target = REDIRECTS[url.pathname];
    if (target && req.headers['next-router-segment-prefetch']) {
      res.writeHead(307, { location: target });
      return res.end();
    }
    const headers = { ...req.headers };
    delete headers.host;
    const upstream = await fetch(UPSTREAM + req.url, {
      method: req.method,
      headers,
      redirect: 'manual',
    });
    const outHeaders = Object.fromEntries(
      [...upstream.headers].filter(
        ([k]) => !['content-encoding', 'content-length', 'transfer-encoding'].includes(k),
      ),
    );
    res.writeHead(upstream.status, outHeaders);
    res.end(Buffer.from(await upstream.arrayBuffer()));
  })
  .listen(4000, () => console.log('proxy on http://localhost:4000'));
