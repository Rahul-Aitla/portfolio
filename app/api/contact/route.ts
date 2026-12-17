import { NextResponse } from 'next/server';
import { ID } from 'node-appwrite';
import { contactFormSchema } from '@/lib/contact-schema';
import { getServerDatabases, getDatabaseId } from '@/lib/appwrite-server';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
  }

  const databases = getServerDatabases();
  const databaseId = getDatabaseId();
  const tableId = process.env.NEXT_PUBLIC_APPWRITE_TABLE_ID;

  if (!databases || !databaseId || !tableId) {
    console.error('Contact form is not configured: missing APPWRITE_API_KEY or database/table IDs');
    return NextResponse.json({ error: 'Contact service is not configured' }, { status: 503 });
  }

  const { name, email, phone, message } = parsed.data;

  try {
    await databases.createDocument(databaseId, tableId, ID.unique(), {
      name,
      email,
      phone,
      message,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to store contact message:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
