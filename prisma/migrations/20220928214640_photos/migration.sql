-- CreateTable
CREATE TABLE "Photo" (
    "uploadedAt" INTEGER NOT NULL,
    "height" INTEGER,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "path" TEXT,
    "publishedAt" INTEGER,
    "sizeInBytes" INTEGER,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "width" INTEGER,
    "originalHeight" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "originalPath" TEXT NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "originalWidth" INTEGER NOT NULL
);
