/*
  Warnings:

  - You are about to drop the column `uploadedAt` on the `Resource` table. All the data in the column will be lost.
  - Added the required column `createdAt` to the `Resource` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Resource" (
    "createdAt" INTEGER NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL
);
INSERT INTO "new_Resource" ("id", "status") SELECT "id", "status" FROM "Resource";
DROP TABLE "Resource";
ALTER TABLE "new_Resource" RENAME TO "Resource";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
