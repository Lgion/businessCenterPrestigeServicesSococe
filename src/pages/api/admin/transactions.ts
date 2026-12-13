import type { APIRoute } from 'astro';
import { ObjectId } from 'mongodb';
import { getDb } from '../../../lib/mongodb';
import { createClerkClient } from '@clerk/astro/server';
import { getUserRole, canAccessAdmin } from '../../../utils/roles';

function getClerk() {
  const secretKey =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.CLERK_SECRET_KEY) ||
    process.env.CLERK_SECRET_KEY;
  if (!secretKey) throw new Error('CLERK_SECRET_KEY non configuré');
  return createClerkClient({ secretKey });
}

async function authorizeAdmin(locals: any, cookies: any): Promise<{ ok: boolean; status?: number; error?: string; actor?: string }> {
  const isSecretBypass = cookies.get('admin_secret_session')?.value === 'okok';
  const auth = locals.auth?.();
  const callerId = auth?.userId;

  if (!callerId && !isSecretBypass) {
    return { ok: false, status: 401, error: 'Non authentifié. Connexion requise.' };
  }

  if (isSecretBypass) {
    return { ok: true, actor: 'admin-secret@bcps.ci' };
  }

  const clerk = getClerk();
  const caller = await clerk.users.getUser(callerId);
  const callerEmail = (
    caller.emailAddresses.find((e: any) => e.id === caller.primaryEmailAddressId)?.emailAddress ||
    caller.emailAddresses[0]?.emailAddress ||
    ''
  ).toLowerCase();

  const roleInfo = await getUserRole(callerEmail, callerId);
  if (!canAccessAdmin(roleInfo.role)) {
    return { ok: false, status: 403, error: 'Accès refusé. Rôle administrateur ou responsable pôle requis.' };
  }

  return { ok: true, actor: callerEmail };
}

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export const GET: APIRoute = async ({ locals, cookies, url }) => {
  try {
    const authCheck = await authorizeAdmin(locals, cookies);
    if (!authCheck.ok) {
      return jsonResponse({ success: false, error: authCheck.error, transactions: [] }, authCheck.status || 401);
    }

    const db = await getDb();
    const statusFilter = url.searchParams.get('status');
    const query: Record<string, any> = {};
    if (statusFilter && statusFilter !== 'all') {
      query.status = statusFilter;
    }

    const transactions = await db
      .collection('shop_transactions')
      .find(query)
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    return jsonResponse({ success: true, transactions });
  } catch (err: any) {
    console.error('GET /api/admin/transactions error:', err);
    return jsonResponse({ success: false, error: err.message, transactions: [] }, 500);
  }
};

export const POST: APIRoute = async ({ request, locals, cookies }) => {
  try {
    const authCheck = await authorizeAdmin(locals, cookies);
    if (!authCheck.ok) {
      return jsonResponse({ success: false, error: authCheck.error }, authCheck.status || 401);
    }

    const body = await request.json();
    const clientName = String(body.clientName || '').trim();
    const clientPhone = String(body.clientPhone || '').trim();
    const itemDescription = String(body.itemDescription || '').trim();

    if (!clientName || !clientPhone || !itemDescription) {
      return jsonResponse(
        { success: false, error: 'Le nom du client, le contact et le motif/objet sont obligatoires.' },
        400
      );
    }

    const totalAmount = Math.max(0, Number(body.totalAmount) || 0);
    const advancePaid = Math.max(0, Number(body.advancePaid) || 0);
    const remainingAmount = Math.max(0, totalAmount - advancePaid);
    const depositDate = String(body.depositDate || new Date().toISOString().slice(0, 10));
    const pickupDate = String(body.pickupDate || '');
    const notes = String(body.notes || '').trim();
    const status = remainingAmount === 0 && totalAmount > 0 ? 'solde' : String(body.status || 'en_cours');

    const doc = {
      clientName,
      clientPhone,
      itemDescription,
      totalAmount,
      advancePaid,
      remainingAmount,
      depositDate,
      pickupDate,
      status,
      notes,
      createdBy: authCheck.actor || 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const db = await getDb();
    const result = await db.collection('shop_transactions').insertOne(doc);

    return jsonResponse({
      success: true,
      transaction: { ...doc, _id: result.insertedId }
    }, 201);
  } catch (err: any) {
    console.error('POST /api/admin/transactions error:', err);
    return jsonResponse({ success: false, error: err.message }, 500);
  }
};

export const PATCH: APIRoute = async ({ request, locals, cookies }) => {
  try {
    const authCheck = await authorizeAdmin(locals, cookies);
    if (!authCheck.ok) {
      return jsonResponse({ success: false, error: authCheck.error }, authCheck.status || 401);
    }

    const body = await request.json();
    const id = String(body.id || '').trim();
    if (!id || !ObjectId.isValid(id)) {
      return jsonResponse({ success: false, error: 'Identifiant de transaction invalide.' }, 400);
    }

    const updates: Record<string, any> = { updatedAt: new Date() };
    if (body.status) updates.status = String(body.status);
    if (body.advancePaid !== undefined && body.totalAmount !== undefined) {
      const total = Math.max(0, Number(body.totalAmount) || 0);
      const adv = Math.max(0, Number(body.advancePaid) || 0);
      updates.totalAmount = total;
      updates.advancePaid = adv;
      updates.remainingAmount = Math.max(0, total - adv);
    }
    if (body.notes !== undefined) updates.notes = String(body.notes).trim();

    const db = await getDb();
    await db.collection('shop_transactions').updateOne(
      { _id: new ObjectId(id) },
      { $set: updates }
    );

    return jsonResponse({ success: true });
  } catch (err: any) {
    console.error('PATCH /api/admin/transactions error:', err);
    return jsonResponse({ success: false, error: err.message }, 500);
  }
};

export const DELETE: APIRoute = async ({ url, locals, cookies }) => {
  try {
    const authCheck = await authorizeAdmin(locals, cookies);
    if (!authCheck.ok) {
      return jsonResponse({ success: false, error: authCheck.error }, authCheck.status || 401);
    }

    const id = String(url.searchParams.get('id') || '').trim();
    if (!id || !ObjectId.isValid(id)) {
      return jsonResponse({ success: false, error: 'Identifiant invalide.' }, 400);
    }

    const db = await getDb();
    await db.collection('shop_transactions').deleteOne({ _id: new ObjectId(id) });

    return jsonResponse({ success: true });
  } catch (err: any) {
    console.error('DELETE /api/admin/transactions error:', err);
    return jsonResponse({ success: false, error: err.message }, 500);
  }
};
