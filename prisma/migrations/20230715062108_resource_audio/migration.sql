/*
  Warnings:

  - Added the required column `resourceId` to the `Audio` table without a default value. This is not possible if the table is not empty.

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
    "resourceId" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL,
    CONSTRAINT "Audio_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Audio" ("date", "id", "name", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt") SELECT "date", "id", "name", "path", "publishedAt", "sizeInBytes", "status", "title", "uploadedAt" FROM "Audio";
DROP TABLE "Audio";
ALTER TABLE "new_Audio" RENAME TO "Audio";
CREATE UNIQUE INDEX "Audio_resourceId_key" ON "Audio"("resourceId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
