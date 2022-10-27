/*
  Warnings:

  - You are about to drop the column `spotlight` on the `Photo` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Photo" (
    "date" TEXT NOT NULL,
    "height" INTEGER,
    "id" TEXT NOT NULL PRIMARY KEY,
    "location" TEXT NOT NULL,
    "name" TEXT,
    "path" TEXT,
    "publishedAt" INTEGER,
    "sizeInBytes" INTEGER,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL,
    "width" INTEGER,
    "originalHeight" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "originalPath" TEXT NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "originalWidth" INTEGER NOT NULL
);
INSERT INTO "new_Photo" ("date", "height", "id", "location", "name", "originalHeight", "originalName", "originalPath", "originalSizeInBytes", "originalWidth", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt", "width") SELECT "date", "height", "id", "location", "name", "originalHeight", "originalName", "originalPath", "originalSizeInBytes", "originalWidth", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
