ALTER TABLE `photos` RENAME COLUMN "original_key" TO "original";--> statement-breakpoint
ALTER TABLE `photos` RENAME COLUMN "thumbnail_key" TO "thumbnail";--> statement-breakpoint
ALTER TABLE `photos` DROP COLUMN `original_etag`;--> statement-breakpoint
ALTER TABLE `photos` DROP COLUMN `thumbnail_etag`;--> statement-breakpoint
ALTER TABLE `audios` DROP COLUMN `etag`;--> statement-breakpoint
ALTER TABLE `videos` DROP COLUMN `etag`;