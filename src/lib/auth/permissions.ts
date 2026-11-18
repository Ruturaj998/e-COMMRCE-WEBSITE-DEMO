import { Role } from "@prisma/client";

const adminRoles = new Set<Role>([Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF]);

export function canAccessAdmin(role?: Role) { return Boolean(role && adminRoles.has(role)); }
export function canManageProducts(role?: Role) { return role === Role.SUPER_ADMIN || role === Role.ADMIN || role === Role.STAFF; }
export function canManageSettings(role?: Role) { return role === Role.SUPER_ADMIN || role === Role.ADMIN; }
