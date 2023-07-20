/*
  Warnings:

  - You are about to drop the column `originalHeight` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `originalName` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `originalPath` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `originalSizeInBytes` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `originalWidth` on the `Photo` table. All the data in the column will be lost.
  - Added the required column `thumbnailName` to the `Photo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `thumbnailPath` to the `Photo` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Photo" (
    "date" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "height" INTEGER NOT NULL,
    "width" INTEGER NOT NULL,
    "sizeInBytes" INTEGER NOT NULL,
    "thumbnailName" TEXT NOT NULL,
    "thumbnailPath" TEXT NOT NULL,
    "resourceId" TEXT NOT NULL,
    CONSTRAINT "Photo_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Photo" ("date", "height", "id", "location", "name", "path", "resourceId", "sizeInBytes", "title", "width") SELECT "date", "height", "id", "location", "name", "path", "resourceId", "sizeInBytes", "title", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
CREATE UNIQUE INDEX "Photo_resourceId_key" ON "Photo"("resourceId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
