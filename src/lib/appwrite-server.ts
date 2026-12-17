import { Client, Databases } from 'node-appwrite';

/**
 * Server-side Appwrite client authenticated with an API key.
 * Never import this from client components — the key must stay server-only.
 *
 * Returns null when APPWRITE_API_KEY is not configured so callers can
 * degrade gracefully instead of throwing during local development.
 */
export function getServerDatabases(): Databases | null {
  const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;

  if (!endpoint || !projectId || !apiKey) {
    return null;
  }

  const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
  return new Databases(client);
}

export function getDatabaseId(): string | null {
  return process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ?? null;
}
