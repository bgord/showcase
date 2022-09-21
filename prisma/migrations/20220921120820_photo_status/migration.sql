/*
  Warnings:

  - Added the required column `status` to the `Photo` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Photo" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "status" TEXT NOT NULL
);
INSERT INTO "new_Photo" ("createdAt", "height", "id", "name", "originalSizeInBytes", "path", "title", "width") SELECT "createdAt", "height", "id", "name", "originalSizeInBytes", "path", "title", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
