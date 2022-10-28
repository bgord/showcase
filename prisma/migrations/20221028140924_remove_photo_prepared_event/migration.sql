/*
  Warnings:

  - Made the column `height` on table `Photo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `name` on table `Photo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `path` on table `Photo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sizeInBytes` on table `Photo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `width` on table `Photo` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Photo" (
    "date" TEXT NOT NULL,
    "height" INTEGER NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "location" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "publishedAt" INTEGER,
    "sizeInBytes" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL,
    "width" INTEGER NOT NULL,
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
