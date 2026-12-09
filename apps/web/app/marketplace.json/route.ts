// Claude Code plugin marketplace: `/plugin marketplace add https://skills.creai.dev/marketplace.json`.
// Lists only the free Meeting Actions plugin (the zip in public/plugins). Paid kits stay on checkout.
// Each fetch writes one [store] line so we can count how many people added the marketplace.

export const dynamic = 'force-dynamic';

const ORIGIN = 'https://skills.creai.dev';

const MARKETPLACE = {
  name: 'creai',
  owner: { name: 'creai.dev', url: ORIGIN },
  metadata: {
    description: 'Business skills for Claude from creai.dev. The free Meeting Actions plugin; paid kits at skills.creai.dev.',
  },
  plugins: [
    {
      name: 'creai-meeting-actions',
      description:
        'Turn a meeting transcript into decisions, owned action items with deadlines, open questions and a follow-up email draft.',
      version: '1.0.0',
      homepage: ORIGIN,
      source: {
        source: 'archive',
        url: `${ORIGIN}/plugins/creai-meeting-actions-1.0.0.zip`,
        sha256: 'ec2975f77720d06a8e6c1da6188da4bee96f9f3d1204053ee635a8bea6bd8484',
      },
    },
  ],
};

export function GET(req: Request) {
  const ua = (req.headers.get('user-agent') || '').toLowerCase();
  const client = ua.includes('claude') ? 'claude' : ua.includes('mozilla') ? 'browser' : 'other';
  console.log(`[store] event=marketplace item=creai client=${client}`);
  return Response.json(MARKETPLACE, { headers: { 'Cache-Control': 'no-store' } });
}
