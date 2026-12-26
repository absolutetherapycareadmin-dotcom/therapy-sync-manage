export type AuthProfileMetadata = {
  email: string | null;
  fullName: string | null;
  avatarUrl: string | null;
};

function readText(metadata: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

function readHttpsUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function readHttpsUrlFromKeys(metadata: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const value = metadata[key];
    if (typeof value !== "string") continue;
    const url = readHttpsUrl(value.trim());
    if (url) return url;
  }
  return null;
}

export function profileMetadataFromAuth(
  email: string | null,
  userMetadata: unknown,
): AuthProfileMetadata {
  const metadata =
    userMetadata && typeof userMetadata === "object"
      ? (userMetadata as Record<string, unknown>)
      : {};

  return {
    email: email?.trim() || null,
    fullName: readText(metadata, ["full_name", "name"]),
    avatarUrl: readHttpsUrlFromKeys(metadata, ["avatar_url", "picture"]),
  };
}