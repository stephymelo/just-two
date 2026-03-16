export type UserId = "steph" | "max";

export interface AvatarConfig {
  hat: string | null;
  glasses: string | null;
  shirt: string | null;
  pants: string | null;
}

export interface UserProfile {
  id: UserId;
  displayName: string;
  avatarSetupComplete: boolean;
  avatar: AvatarConfig;
}

export interface JournalEntry {
  id: string;
  authorId: UserId;
  authorName: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
