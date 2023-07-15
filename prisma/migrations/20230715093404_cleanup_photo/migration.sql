/*
  Warnings:

  - You are about to drop the column `publishedAt` on the `Photo` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Photo` table. All the data in the column will be lost.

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
    "sizeInBytes" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL,
    "width" INTEGER NOT NULL,
    "originalHeight" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "originalPath" TEXT NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "originalWidth" INTEGER NOT NULL,
    "resourceId" TEXT NOT NULL,
    CONSTRAINT "Photo_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Photo" ("date", "height", "id", "location", "name", "originalHeight", "originalName", "originalPath", "originalSizeInBytes", "originalWidth", "path", "resourceId", "sizeInBytes", "title", "uploadedAt", "width") SELECT "date", "height", "id", "location", "name", "originalHeight", "originalName", "originalPath", "originalSizeInBytes", "originalWidth", "path", "resourceId", "sizeInBytes", "title", "uploadedAt", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
CREATE UNIQUE INDEX "Photo_resourceId_key" ON "Photo"("resourceId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
