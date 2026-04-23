PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_newsletter_signups` (
	`id` text PRIMARY KEY NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`email` text NOT NULL,
	`status` text NOT NULL,
	`request_token` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_newsletter_signups`("id", "revision", "email", "status", "request_token", "created_at", "updated_at") SELECT "id", "revision", "email", "status", "request_token", "created_at", "updated_at" FROM `newsletter_signups`;--> statement-breakpoint
DROP TABLE `newsletter_signups`;--> statement-breakpoint
ALTER TABLE `__new_newsletter_signups` RENAME TO `newsletter_signups`;--> statement-breakpoint
PRAGMA foreign_keys=ON;