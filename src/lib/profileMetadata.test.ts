import { describe, expect, it } from "bun:test";
import { profileMetadataFromAuth } from "@/lib/profileMetadata";

describe("profileMetadataFromAuth", () => {
  it("maps Google name, email, and picture claims into profile fields", () => {
    expect(
      profileMetadataFromAuth("  admin@example.com  ", {
        name: "Therapy Admin",
        picture: "https://lh3.googleusercontent.com/profile-photo",
      }),
    ).toEqual({
      email: "admin@example.com",
      fullName: "Therapy Admin",
      avatarUrl: "https://lh3.googleusercontent.com/profile-photo",
    });
  });

  it("prefers Supabase-normalized claims and rejects non-HTTPS picture URLs", () => {
    expect(
      profileMetadataFromAuth(null, {
        full_name: "Normalized Name",
        name: "Fallback Name",
        avatar_url: "http://example.test/avatar.png",
        picture: "https://example.test/avatar.png",
      }),
    ).toEqual({
      email: null,
      fullName: "Normalized Name",
      avatarUrl: "https://example.test/avatar.png",
    });
  });
});