-- CreateTable
CREATE TABLE "Video" (
    "date" TEXT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "sizeInBytes" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "resourceId" TEXT NOT NULL,
    CONSTRAINT "Video_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Video_resourceId_key" ON "Video"("resourceId");
