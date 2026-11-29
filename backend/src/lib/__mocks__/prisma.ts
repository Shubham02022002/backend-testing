import { mockDeep, mockReset } from "vitest-mock-extended";
import type { PrismaClient } from "../../generated/prisma/client.js";

export const prismaMock = mockDeep<PrismaClient>();

export const resetPrismaMock = () => {
  mockReset(prismaMock);
};
