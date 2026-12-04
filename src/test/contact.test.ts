import { describe, expect, it } from "vitest";
import { buildMailto, contactSchema } from "@/lib/contact";

describe("contact form", () => {
  it("rejects an empty name, a bad email and an empty message", () => {
    const result = contactSchema.safeParse({ name: " ", email: "nope", message: "" });
    expect(result.success).toBe(false);
  });

  it("addresses the message to the given inbox with the visitor's details", () => {
    const link = buildMailto("kalaiyx55@gmail.com", {
      name: "Asha",
      email: "asha@example.com",
      message: "Hello & welcome",
    });
    expect(link.startsWith("mailto:kalaiyx55@gmail.com?subject=")).toBe(true);
    expect(decodeURIComponent(link)).toContain("Hello & welcome");
    expect(decodeURIComponent(link)).toContain("asha@example.com");
  });
});
