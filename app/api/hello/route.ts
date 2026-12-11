export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if(!url) {
    return Response.json({error: "Du måste skicka med en url"}, {status: 400})
  }

  return Response.json({ message: "Jag fick adressen", url:url})
}
