-- Written by hand. The generated version dropped and recreated `playlist`, which cascades to its
-- entries, because `PRAGMA foreign_keys` has no effect inside the migration's transaction.
ALTER TABLE `playlist` RENAME COLUMN `is_sync_enabled` TO `is_file_sync_enabled`;--> statement-breakpoint
CREATE TABLE `__new_playlist_track` (
	`updated_at` integer NOT NULL,
	`playlist_uid` text NOT NULL,
	`sort_key` text NOT NULL,
	`track_uid` text NOT NULL,
	PRIMARY KEY(`playlist_uid`, `track_uid`),
	FOREIGN KEY (`playlist_uid`) REFERENCES `playlist`(`uid`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`track_uid`) REFERENCES `track`(`uid`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "playlist_track_sort_key_check" CHECK("__new_playlist_track"."sort_key" <> '')
);
--> statement-breakpoint
INSERT INTO `__new_playlist_track`("updated_at", "playlist_uid", "sort_key", "track_uid") SELECT "playlist"."updated_at", "playlist_track"."playlist_uid", "playlist_track"."sort_key", "playlist_track"."track_uid" FROM `playlist_track` INNER JOIN `playlist` ON "playlist"."uid" = "playlist_track"."playlist_uid";--> statement-breakpoint
DROP TABLE `playlist_track`;--> statement-breakpoint
ALTER TABLE `__new_playlist_track` RENAME TO `playlist_track`;--> statement-breakpoint
CREATE INDEX `playlist_track_order_index` ON `playlist_track` (`playlist_uid`,`sort_key`,`track_uid`);--> statement-breakpoint
CREATE INDEX `playlist_track_track_uid_index` ON `playlist_track` (`track_uid`);
