import { User } from "@prisma/client";

export const sanitizeUser = <T extends Partial<User>>(user: T) => {
  const { passwordHash: _passwordHash, ...safeUser } = user;
  return safeUser;
};
