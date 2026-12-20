
import { NextResponse } from "next/server";

export function proxy(request) {
  const hostname = request.headers.get("host");

  if (hostname === "hackathon.buttnetworks.com") {
    return NextResponse.redirect(
      new URL("/hackathon", "https://buttnetworks.com"),
      308
    );
  }

  return NextResponse.next();
}
