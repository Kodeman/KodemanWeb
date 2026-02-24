export async function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: https://kochaver.com/sitemap.xml`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })
}
