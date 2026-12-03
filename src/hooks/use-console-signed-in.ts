import { useEffect, useState } from "react";

// The console's auth (Clerk) keeps a `__client_uat` cookie on upstash.com:
// a unix timestamp while signed in, "0" when signed out. Newer Clerk versions
// also write a suffixed copy (`__client_uat_<suffix>`) and read it first.
// It is only a hint: an expired session still reads as signed in, and the
// console then asks the user to sign in, the same as the Login link does.
function readSignedIn(): boolean {
  let plain: string | undefined;
  let suffixed: string | undefined;
  for (const part of document.cookie.split("; ")) {
    const eq = part.indexOf("=");
    const name = part.slice(0, eq);
    const value = part.slice(eq + 1);
    if (name === "__client_uat") {
      plain = value;
    } else if (name.startsWith("__client_uat_")) {
      suffixed = value;
    }
  }
  return Number(suffixed || plain || "0") > 0;
}

// Read after mount so static pages stay cacheable and hydration matches.
export function useConsoleSignedIn(): boolean {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    setSignedIn(readSignedIn());
  }, []);

  return signedIn;
}
