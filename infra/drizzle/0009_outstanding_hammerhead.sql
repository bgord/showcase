PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_audios` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`key` text NOT NULL,
	`title` text NOT NULL,
	`date` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_audios`("id", "revision", "key", "title", "date") SELECT "id", "revision", "key", "title", "date" FROM `audios`;--> statement-breakpoint
DROP TABLE `audios`;--> statement-breakpoint
ALTER TABLE `__new_audios` RENAME TO `audios`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_campaigns` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`trigger_name` text NOT NULL,
	`trigger` text NOT NULL,
	`recipients` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_campaigns`("id", "trigger_name", "trigger", "recipients", "created_at") SELECT "id", "trigger_name", "trigger", "recipients", "created_at" FROM `campaigns`;--> statement-breakpoint
DROP TABLE `campaigns`;--> statement-breakpoint
ALTER TABLE `__new_campaigns` RENAME TO `campaigns`;--> statement-breakpoint
CREATE INDEX `campaigns_created_at_idx` ON `campaigns` (`created_at`);--> statement-breakpoint
CREATE INDEX `campaigns_trigger_name_idx` ON `campaigns` (`trigger_name`);--> statement-breakpoint
CREATE TABLE `__new_newsletter_sign_ups` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`email` text NOT NULL,
	`status` text NOT NULL,
	`request_token` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_newsletter_sign_ups`("id", "revision", "email", "status", "request_token", "created_at", "updated_at") SELECT "id", "revision", "email", "status", "request_token", "created_at", "updated_at" FROM `newsletter_sign_ups`;--> statement-breakpoint
DROP TABLE `newsletter_sign_ups`;--> statement-breakpoint
ALTER TABLE `__new_newsletter_sign_ups` RENAME TO `newsletter_sign_ups`;--> statement-breakpoint
CREATE TABLE `__new_photos` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`original` text NOT NULL,
	`thumbnail` text NOT NULL,
	`title` text NOT NULL,
	`location` text NOT NULL,
	`date` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_photos`("id", "revision", "original", "thumbnail", "title", "location", "date") SELECT "id", "revision", "original", "thumbnail", "title", "location", "date" FROM `photos`;--> statement-breakpoint
DROP TABLE `photos`;--> statement-breakpoint
ALTER TABLE `__new_photos` RENAME TO `photos`;--> statement-breakpoint
CREATE TABLE `__new_resources` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`kind` text NOT NULL,
	`status` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`scheduled_for` integer
);
--> statement-breakpoint
INSERT INTO `__new_resources`("id", "revision", "kind", "status", "created_at", "updated_at", "scheduled_for") SELECT "id", "revision", "kind", "status", "created_at", "updated_at", "scheduled_for" FROM `resources`;--> statement-breakpoint
DROP TABLE `resources`;--> statement-breakpoint
ALTER TABLE `__new_resources` RENAME TO `resources`;--> statement-breakpoint
CREATE INDEX `resources_status_idx` ON `resources` (`status`);--> statement-breakpoint
CREATE TABLE `__new_user_preferences` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`userId` text(36) NOT NULL,
	`preference` text NOT NULL,
	`value` text NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_user_preferences`("id", "userId", "preference", "value", "updatedAt") SELECT "id", "userId", "preference", "value", "updatedAt" FROM `user_preferences`;--> statement-breakpoint
DROP TABLE `user_preferences`;--> statement-breakpoint
ALTER TABLE `__new_user_preferences` RENAME TO `user_preferences`;--> statement-breakpoint
CREATE UNIQUE INDEX `user_preferences_userId_preference_uidx` ON `user_preferences` (`userId`,`preference`);--> statement-breakpoint
CREATE INDEX `user_preferences_userId_idx` ON `user_preferences` (`userId`);--> statement-breakpoint
CREATE INDEX `user_preferences_preference_idx` ON `user_preferences` (`preference`);--> statement-breakpoint
CREATE TABLE `__new_videos` (
	`id` text(36) PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`key` text NOT NULL,
	`title` text NOT NULL,
	`date` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_videos`("id", "revision", "key", "title", "date") SELECT "id", "revision", "key", "title", "date" FROM `videos`;--> statement-breakpoint
DROP TABLE `videos`;--> statement-breakpoint
ALTER TABLE `__new_videos` RENAME TO `videos`;