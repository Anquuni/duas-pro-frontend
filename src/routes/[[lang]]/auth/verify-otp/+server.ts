import { json, type RequestHandler } from "@sveltejs/kit";

export const POST: RequestHandler = async ({ request, locals }) => {
  const { email, token } = await request.json();

  if (!email || !token) {
    return json({ success: false, error: "Email und Code sind erforderlich." });
  }

  const { error } = await locals.supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });

  if (error) {
    return json({ success: false, error: "Ungültiger oder abgelaufener Code." });
  }

  return json({ success: true });
};
