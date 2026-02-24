export async function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: https://thesaunabuild.com/sitemap.xml`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  })
}
