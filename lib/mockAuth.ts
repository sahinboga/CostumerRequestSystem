import type { User, UserRole } from "@/types";

/**
 * Mock kullanıcı veritabanı
 * Gerçek uygulamada API'den doğrulanır.
 */
const MOCK_USERS: Array<{ id: string; email: string; password: string; name: string; role: UserRole }> = [
  { id: "user-standard", email: "user@test.com", password: "user123", name: "Standart Kullanıcı", role: "standard" },
  { id: "user-admin", email: "admin@test.com", password: "admin123", name: "Admin", role: "admin" },
];

export function mockLogin(email: string, password: string): User | null {
  const found = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!found) return null;
  return {
    id: found.id,
    email: found.email,
    name: found.name,
    role: found.role,
  };
}
