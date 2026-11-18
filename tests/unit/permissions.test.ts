import { describe, expect, it } from "vitest";
import { Role } from "@prisma/client";
import { canAccessAdmin, canManageSettings } from "@/lib/auth/permissions";
describe("role permissions", () => {
  it("keeps customers out of administration", () => expect(canAccessAdmin(Role.CUSTOMER)).toBe(false));
  it("allows staff into administration but not store settings", () => { expect(canAccessAdmin(Role.STAFF)).toBe(true); expect(canManageSettings(Role.STAFF)).toBe(false); });
});
