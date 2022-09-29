-- CreateTable
CREATE TABLE "Photo" (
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
