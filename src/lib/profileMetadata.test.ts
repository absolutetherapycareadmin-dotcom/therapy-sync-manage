import { deepStrictEqual } from "node:assert/strict";
import { describe, it } from "node:test";
import { profileMetadataFromAuth } from "@/lib/profileMetadata";

describe("profileMetadataFromAuth", () => {
  it("maps Google name, email, and picture claims into profile fields", () => {
    deepStrictEqual(
      profileMetadataFromAuth("  admin@example.com  ", {
        name: "Therapy Admin",
        picture: "https://lh3.googleusercontent.com/profile-photo",
      }),
      {
        email: "admin@example.com",
        fullName: "Therapy Admin",
        avatarUrl: "https://lh3.googleusercontent.com/profile-photo",
      },
    );
  });

  it("prefers Supabase-normalized claims and rejects non-HTTPS picture URLs", () => {
    deepStrictEqual(
      profileMetadataFromAuth(null, {
        full_name: "Normalized Name",
        name: "Fallback Name",
        avatar_url: "http://example.test/avatar.png",
        picture: "https://example.test/avatar.png",
      }),
      {
        email: null,
        fullName: "Normalized Name",
        avatarUrl: "https://example.test/avatar.png",
      },
    );
  });
});