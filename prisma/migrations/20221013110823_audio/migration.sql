-- CreateTable
CREATE TABLE "Audio" (
    "date" TEXT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "path" TEXT,
    "publishedAt" INTEGER,
    "sizeInBytes" INTEGER,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "uploadedAt" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "originalPath" TEXT NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL
);
