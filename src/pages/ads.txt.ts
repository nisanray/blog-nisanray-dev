export function GET() {
  const client = import.meta.env.PUBLIC_ADSENSE_CLIENT as string | undefined;
  const body = client
    ? `google.com, ${client.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`
    : '# ads.txt placeholder - set PUBLIC_ADSENSE_CLIENT after AdSense approval\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
