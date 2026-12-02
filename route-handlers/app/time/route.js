export async function GET(params) {
  return Response.json({ time: new Date().toLocaleString() });
}
