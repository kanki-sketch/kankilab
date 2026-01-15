CREATE TABLE `spaceAvailabilityBlocks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`spaceId` int NOT NULL,
	`startDate` date NOT NULL,
	`endDate` date NOT NULL,
	`startTime` varchar(10),
	`endTime` varchar(10),
	`reason` varchar(200),
	`isRecurring` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `spaceAvailabilityBlocks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `spaceOperatingHours` (
	`id` int AUTO_INCREMENT NOT NULL,
	`spaceId` int NOT NULL,
	`dayOfWeek` int NOT NULL,
	`openTime` varchar(10) NOT NULL,
	`closeTime` varchar(10) NOT NULL,
	`isClosed` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `spaceOperatingHours_id` PRIMARY KEY(`id`)
);
