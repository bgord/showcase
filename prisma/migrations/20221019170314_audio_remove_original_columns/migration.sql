/*
  Warnings:

  - You are about to drop the column `originalName` on the `Audio` table. All the data in the column will be lost.
  - You are about to drop the column `originalPath` on the `Audio` table. All the data in the column will be lost.
  - You are about to drop the column `originalSizeInBytes` on the `Audio` table. All the data in the column will be lost.
  - Made the column `name` on table `Audio` required. This step will fail if there are existing NULL values in that column.
  - Made the column `path` on table `Audio` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sizeInBytes` on table `Audio` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Audio" (
    "date" TEXT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "publishedAt" INTEGER,
    "sizeInBytes" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL
);
INSERT INTO "new_Audio" ("date", "id", "name", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt") SELECT "date", "id", "name", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt" FROM "Audio";
DROP TABLE "Audio";
ALTER TABLE "new_Audio" RENAME TO "Audio";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
