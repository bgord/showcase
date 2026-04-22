CREATE TABLE `newsletter_signups` (
	`id` text PRIMARY KEY NOT NULL,
	`revision` integer NOT NULL,
	`email` text NOT NULL,
	`status` text NOT NULL,
	`request_token` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
