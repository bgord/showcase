/*
  Warnings:

  - Added the required column `updatedAt` to the `NewsletterSignup` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_NewsletterSignup" (
    "createdAt" INTEGER NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "requestToken" TEXT NOT NULL,
    "updatedAt" INTEGER NOT NULL
);
INSERT INTO "new_NewsletterSignup" ("createdAt", "email", "id", "requestToken", "status") SELECT "createdAt", "email", "id", "requestToken", "status" FROM "NewsletterSignup";
DROP TABLE "NewsletterSignup";
ALTER TABLE "new_NewsletterSignup" RENAME TO "NewsletterSignup";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
