-- CreateTable
CREATE TABLE "Photo" (
    "createdAt" INTEGER NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "originalHeight" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "originalPath" TEXT NOT NULL,
    "originalSizeInBytes" INTEGER NOT NULL,
    "originalWidth" INTEGER NOT NULL
);
