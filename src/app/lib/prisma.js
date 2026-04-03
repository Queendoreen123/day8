import {PrismaClient} from "@prisma/client";
const grobalForPrisma=grobalThis;
export const prisma=
globalForPrisma.prisma ||
new PrismaClient({
    log:["warn","error"]
});

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}