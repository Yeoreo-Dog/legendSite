export type HandleFunction = (i: string, s: string) => Promise<void>;

export type UserProfile = {
  id?: string;
  name?: string;
  nickname?: string;
  email?: string;
  telephone?: string;
  adminYn?: string;
  point?: number;
  recommendUser?: string;
  regDate?: Date;
};
