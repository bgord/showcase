/*
  Warnings:

  - Added the required column `requestToken` to the `NewsletterSignup` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_NewsletterSignup" (
    "createdAt" INTEGER NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "requestToken" TEXT NOT NULL
);
INSERT INTO "new_NewsletterSignup" ("createdAt", "email", "id", "status") SELECT "createdAt", "email", "id", "status" FROM "NewsletterSignup";
DROP TABLE "NewsletterSignup";
ALTER TABLE "new_NewsletterSignup" RENAME TO "NewsletterSignup";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
