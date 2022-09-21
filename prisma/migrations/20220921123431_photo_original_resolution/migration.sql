/*
  Warnings:

  - You are about to drop the column `height` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `width` on the `Photo` table. All the data in the column will be lost.
  - Added the required column `originalHeight` to the `Photo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `originalWidth` to the `Photo` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Photo" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "originalWidth" INTEGER NOT NULL,
    "originalHeight" INTEGER NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "status" TEXT NOT NULL
);
INSERT INTO "new_Photo" ("createdAt", "id", "name", "originalSizeInBytes", "path", "status", "title") SELECT "createdAt", "id", "name", "originalSizeInBytes", "path", "status", "title" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
