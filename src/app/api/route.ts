import { NextResponse } from "next/server";

// The site has no public API under /api (the contact form posts to Web3Forms,
// the cost calculator runs entirely in the browser). Answer bare /api hits
// with a clean 404 JSON instead of the framework error page.
export function GET() {
  return NextResponse.json(
    { error: "Not found", message: "This site does not expose a public API at /api." },
    { status: 404 }
  );
}

export function POST() {
  return NextResponse.json(
    { error: "Not found", message: "This site does not expose a public API at /api." },
    { status: 404 }
  );
}
