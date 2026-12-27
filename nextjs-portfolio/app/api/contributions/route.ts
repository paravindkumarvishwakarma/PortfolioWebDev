import { NextResponse } from 'next/server';

// GitHub does not expose the public contribution calendar through its REST API.
// Read only the date and intensity attributes from the public profile fragment.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetch('https://github.com/users/paravindkumarvishwakarma/contributions', {
      headers: { 'User-Agent': 'ParavindPortfolio/1.0', Accept: 'text/html' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('GitHub did not return the calendar');
    const html = await response.text();
    const days = Array.from(html.matchAll(/<td\b([^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*)>/g), match => {
      const date = match[1].match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = match[1].match(/\bdata-level="([0-4])"/)?.[1];
      return date && level !== undefined ? { date, level: Number(level) } : null;
    }).filter((day): day is { date: string; level: number } => day !== null).sort((a, b) => a.date.localeCompare(b.date));
    if (days.length < 300 || new Set(days.map(day => day.date)).size !== days.length) throw new Error('Unexpected calendar format');
    return NextResponse.json({ days }, { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } });
  } catch {
    return NextResponse.json({ error: 'Contribution calendar is temporarily unavailable.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
