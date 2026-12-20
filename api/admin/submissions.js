import crypto from 'node:crypto';

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

export function verifyAdminPassword(provided, expected) {
  if (!provided || !expected) return false;
  return crypto.timingSafeEqual(sha256(provided), sha256(expected));
}

function getHeader(req, name) {
  const val = req.headers?.[name] ?? req.headers?.[name.toLowerCase()];
  return Array.isArray(val) ? val[0] : val || '';
}

function isValidUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export default async function handler(req, res) {
  const adminPassword = (process.env.ADMIN_PASSWORD || '').trim();
  const supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

  if (!adminPassword) {
    return sendJson(res, 503, {
      error: 'ADMIN_PASSWORD is not configured in Vercel Environment Variables.',
    });
  }
  if (!supabaseUrl || !serviceKey) {
    return sendJson(res, 503, {
      error: 'SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not configured in Vercel Environment Variables.',
    });
  }

  const provided = getHeader(req, 'x-admin-password').trim();
  if (!verifyAdminPassword(provided, adminPassword)) {
    return sendJson(res, 401, { error: 'Incorrect admin password.' });
  }

  if (req.method === 'GET') {
    try {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/deprebot_submissions?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
        },
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error('Supabase fetch error:', response.status, errText);
        return sendJson(res, 502, {
          error: 'Could not read submissions from Supabase. Make sure supabase/admin_schema.sql has been run.',
        });
      }

      const submissions = await response.json();
      return sendJson(res, 200, {
        ok: true,
        total: Array.isArray(submissions) ? submissions.length : 0,
        submissions: Array.isArray(submissions) ? submissions : [],
      });
    } catch (err) {
      console.error('Admin GET error:', err);
      return sendJson(res, 500, { error: 'Unexpected server error.' });
    }
  }

  if (req.method === 'DELETE') {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const id = (reqUrl.searchParams.get('id') || '').trim();
    if (!isValidUuid(id)) {
      return sendJson(res, 400, { error: 'Invalid submission ID.' });
    }

    try {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/deprebot_submissions?id=eq.${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
        },
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error('Supabase delete error:', response.status, errText);
        return sendJson(res, 502, { error: 'Failed to delete submission.' });
      }

      return sendJson(res, 200, { ok: true, id });
    } catch (err) {
      console.error('Admin DELETE error:', err);
      return sendJson(res, 500, { error: 'Unexpected server error.' });
    }
  }

  res.setHeader('Allow', 'GET, DELETE');
  return sendJson(res, 405, { error: 'Method not allowed.' });
}
