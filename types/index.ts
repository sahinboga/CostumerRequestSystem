/**
 * Kullanıcı yetki tipleri
 * - standard: Talep açabilir
 * - admin: Talepleri onaylayabilir ve güncelleyebilir
 */
export type UserRole = "standard" | "admin";

export type Language = "tr" | "en";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

/** Talep durumu */
export type RequestStatus = "pending" | "in_progress" | "resolved" | "rejected";

/** Talep kategorisi */
export type RequestCategory = "technical" | "billing" | "support" | "other";

/** Talep yorumu / cevabı */
export interface RequestComment {
  id: string;
  requestId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface Request {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  status: RequestStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
  comments?: RequestComment[];
}

export interface RequestFilters {
  name: string;
  category: RequestCategory | "";
  status: RequestStatus | "";
}
