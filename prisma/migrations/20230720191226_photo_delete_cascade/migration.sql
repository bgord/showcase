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
    CONSTRAINT "Photo_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Photo" ("date", "height", "id", "location", "name", "path", "resourceId", "sizeInBytes", "thumbnailName", "thumbnailPath", "title", "width") SELECT "date", "height", "id", "location", "name", "path", "resourceId", "sizeInBytes", "thumbnailName", "thumbnailPath", "title", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
CREATE UNIQUE INDEX "Photo_resourceId_key" ON "Photo"("resourceId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
