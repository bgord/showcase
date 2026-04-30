CREATE TABLE `campaigns` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`trigger_name` text NOT NULL,
	`trigger` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `campaigns_created_at_idx` ON `campaigns` (`created_at`);--> statement-breakpoint
CREATE INDEX `campaigns_trigger_name_idx` ON `campaigns` (`trigger_name`);