import { useState, useEffect, useCallback, useRef } from 'react';

export interface SpotifyTrack {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumArt: string | null;
  songUrl: string | null;
  lastPlayedAt?: string;
}

interface UseSpotifyReturn {
  data: SpotifyTrack | null;
  loading: boolean;
  error: string | null;
}

const LOCAL_STORAGE_KEY = 'rahul_aitla_last_played_song';
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function readLocalFallback(): SpotifyTrack | null {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as SpotifyTrack;
    if (parsed.lastPlayedAt && Date.now() - new Date(parsed.lastPlayedAt).getTime() > ONE_WEEK_MS) {
      return null;
    }
    return { ...parsed, isPlaying: false };
  } catch {
    return null;
  }
}

export function useSpotify(): UseSpotifyReturn {
  const [data, setData] = useState<SpotifyTrack | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentTrackRef = useRef<SpotifyTrack | null>(null);

  const fetchSpotifyStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/spotify');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { track: SpotifyTrack | null };

      const track = json.track;

      // When nothing is playing and there is no cached history, keep showing the
      // track from the current session instead of flickering to empty
      if (!track && currentTrackRef.current) {
        setData({ ...currentTrackRef.current, isPlaying: false });
      } else {
        currentTrackRef.current = track;
        setData(track);
      }

      if (track) {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(track));
        } catch {
          // storage unavailable; ignore
        }
      }
      setError(null);
    } catch {
      // Network/server failure: fall back to the locally cached last-played track
      if (!currentTrackRef.current) {
        const fallback = readLocalFallback();
        if (fallback) {
          currentTrackRef.current = fallback;
          setData(fallback);
        }
      }
      setError('Could not load Spotify data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSpotifyStatus();

    // Poll every 15s while the tab is visible; pause when hidden to avoid
    // hammering the server route from background tabs
    let interval: ReturnType<typeof setInterval> | null = null;

    const startPolling = () => {
      if (interval) return;
      interval = setInterval(fetchSpotifyStatus, 15_000);
    };
    const stopPolling = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchSpotifyStatus();
        startPolling();
      } else {
        stopPolling();
      }
    };

    if (document.visibilityState === 'visible') startPolling();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fetchSpotifyStatus]);

  return { data, loading, error };
}
