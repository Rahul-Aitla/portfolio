import { NextResponse } from 'next/server';
import { getServerDatabases, getDatabaseId } from '@/lib/appwrite-server';

export const dynamic = 'force-dynamic';

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const DOCUMENT_ID = 'last_played';

interface LanyardResponse {
  success: boolean;
  data?: {
    listening_to_spotify: boolean;
    spotify: {
      track_id: string;
      song: string;
      artist: string;
      album: string;
      album_art_url: string;
    } | null;
  };
}

interface CachedTrack {
  title: string;
  artist: string;
  albumArt: string | null;
  songUrl: string | null;
  lastPlayedAt: string;
}

function isFresh(lastPlayedAt?: string): boolean {
  if (!lastPlayedAt) return true;
  return Date.now() - new Date(lastPlayedAt).getTime() < ONE_WEEK_MS;
}

async function readCachedTrack() {
  const databases = getServerDatabases();
  const databaseId = getDatabaseId();
  const collectionId = process.env.NEXT_PUBLIC_APPWRITE_SPOTIFY_COLLECTION_ID || 'spotify';
  if (!databases || !databaseId) return null;

  try {
    const doc = await databases.getDocument(databaseId, collectionId, DOCUMENT_ID);
    const track = {
      title: doc.title as string,
      artist: doc.artist as string,
      albumArt: (doc.albumArt as string) ?? null,
      songUrl: (doc.songUrl as string) ?? null,
      lastPlayedAt: doc.lastPlayedAt as string,
    };
    return { track, exists: true };
  } catch {
    return null;
  }
}

async function writeCachedTrack(track: CachedTrack) {
  const databases = getServerDatabases();
  const databaseId = getDatabaseId();
  const collectionId = process.env.NEXT_PUBLIC_APPWRITE_SPOTIFY_COLLECTION_ID || 'spotify';
  if (!databases || !databaseId) return;

  const data = {
    title: track.title,
    artist: track.artist,
    albumArt: track.albumArt,
    songUrl: track.songUrl,
    lastPlayedAt: track.lastPlayedAt,
    isPlaying: false,
  };

  try {
    await databases.updateDocument(databaseId, collectionId, DOCUMENT_ID, data);
  } catch (error: unknown) {
    if ((error as { code?: number })?.code === 404) {
      try {
        await databases.createDocument(databaseId, collectionId, DOCUMENT_ID, data);
      } catch (createError) {
        console.error('Failed to create Spotify cache document:', createError);
      }
    } else {
      console.error('Failed to update Spotify cache document:', error);
    }
  }
}

export async function GET() {
  const discordId = process.env.NEXT_PUBLIC_DISCORD_ID;
  if (!discordId) {
    return NextResponse.json({ error: 'Spotify integration is not configured' }, { status: 503 });
  }

  let liveTrack = null;
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = (await res.json()) as LanyardResponse;
      const spotify = json.data?.spotify;
      if (json.success && json.data?.listening_to_spotify && spotify) {
        liveTrack = {
          isPlaying: true,
          title: spotify.song,
          artist: spotify.artist,
          albumArt: spotify.album_art_url,
          songUrl: `https://open.spotify.com/track/${spotify.track_id}`,
          lastPlayedAt: new Date().toISOString(),
        };
      }
    }
  } catch (error) {
    console.error('Lanyard fetch failed:', error);
  }

  if (liveTrack) {
    // Persist as "last played" only when the song actually changed, to avoid write spam
    try {
      const cached = await readCachedTrack();
      const changed =
        !cached || cached.track.title !== liveTrack.title || cached.track.artist !== liveTrack.artist;
      if (changed) {
        await writeCachedTrack({
          title: liveTrack.title,
          artist: liveTrack.artist,
          albumArt: liveTrack.albumArt,
          songUrl: liveTrack.songUrl,
          lastPlayedAt: liveTrack.lastPlayedAt,
        });
      }
    } catch (error) {
      console.error('Spotify cache update failed:', error);
    }
    return NextResponse.json({ track: liveTrack });
  }

  // Not listening right now (or Lanyard unreachable): fall back to the cached last-played track
  const cached = await readCachedTrack();
  if (cached && isFresh(cached.track.lastPlayedAt)) {
    return NextResponse.json({ track: { ...cached.track, isPlaying: false } });
  }

  return NextResponse.json({ track: null });
}
