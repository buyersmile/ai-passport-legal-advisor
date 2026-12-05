export default function handler(req, res) {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "https://qzgwrnwtwjomgaezbrco.supabase.co"
  ).trim();

  const publishableKey = (
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "sb_publishable_s4oysyj0f3wWMLLfHN5ang_KaBodgXk"
  ).trim();

  res.status(200).json({
    url,
    publishableKey,
    anonKey: publishableKey,
  });
}
