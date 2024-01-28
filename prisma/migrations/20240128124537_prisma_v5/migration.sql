/*
  Warnings:

  - You are about to alter the column `createdAt` on the `History` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `createdAt` on the `NewsletterSignup` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `updatedAt` on the `NewsletterSignup` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `scheduledFor` on the `Photo` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `createdAt` on the `Resource` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `scheduledFor` on the `Resource` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `updatedAt` on the `Resource` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_History" (
    "createdAt" BIGINT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "correlationId" TEXT NOT NULL,
    "operation" TEXT NOT NULL,
    "payload" TEXT
);
INSERT INTO "new_History" ("correlationId", "createdAt", "id", "operation", "payload") SELECT "correlationId", "createdAt", "id", "operation", "payload" FROM "History";
DROP TABLE "History";
ALTER TABLE "new_History" RENAME TO "History";
CREATE TABLE "new_NewsletterSignup" (
    "createdAt" BIGINT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "requestToken" TEXT NOT NULL,
    "updatedAt" BIGINT NOT NULL
);
INSERT INTO "new_NewsletterSignup" ("createdAt", "email", "id", "requestToken", "status", "updatedAt") SELECT "createdAt", "email", "id", "requestToken", "status", "updatedAt" FROM "NewsletterSignup";
DROP TABLE "NewsletterSignup";
ALTER TABLE "new_NewsletterSignup" RENAME TO "NewsletterSignup";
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
    "scheduledFor" BIGINT,
    CONSTRAINT "Photo_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Photo" ("date", "height", "id", "location", "name", "path", "resourceId", "scheduledFor", "sizeInBytes", "thumbnailName", "thumbnailPath", "title", "width") SELECT "date", "height", "id", "location", "name", "path", "resourceId", "scheduledFor", "sizeInBytes", "thumbnailName", "thumbnailPath", "title", "width" FROM "Photo";
DROP TABLE "Photo";
ALTER TABLE "new_Photo" RENAME TO "Photo";
CREATE UNIQUE INDEX "Photo_resourceId_key" ON "Photo"("resourceId");
CREATE TABLE "new_Resource" (
    "createdAt" BIGINT NOT NULL,
    "id" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "updatedAt" BIGINT NOT NULL,
    "scheduledFor" BIGINT
);
INSERT INTO "new_Resource" ("createdAt", "id", "kind", "scheduledFor", "status", "updatedAt") SELECT "createdAt", "id", "kind", "scheduledFor", "status", "updatedAt" FROM "Resource";
DROP TABLE "Resource";
ALTER TABLE "new_Resource" RENAME TO "Resource";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
