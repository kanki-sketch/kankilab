CREATE TABLE `artists` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`name` varchar(100) NOT NULL,
	`nameJa` varchar(100),
	`bio` text,
	`bioJa` text,
	`profileImage` varchar(500),
	`website` varchar(255),
	`instagram` varchar(100),
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `artists_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `artworks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`artistId` int NOT NULL,
	`title` varchar(200) NOT NULL,
	`titleJa` varchar(200),
	`description` text,
	`descriptionJa` text,
	`medium` varchar(100),
	`dimensions` varchar(100),
	`year` int,
	`price` decimal,
	`currency` varchar(3) DEFAULT 'JPY',
	`images` text,
	`aiGeneratedPreview` varchar(500),
	`status` enum('available','sold','reserved','not_for_sale') NOT NULL DEFAULT 'available',
	`isFeatured` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `artworks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `exhibitions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(200) NOT NULL,
	`titleJa` varchar(200),
	`description` text,
	`descriptionJa` text,
	`type` enum('online','offline','hybrid') NOT NULL,
	`startDate` date NOT NULL,
	`endDate` date NOT NULL,
	`location` varchar(200),
	`vrTourUrl` varchar(500),
	`coverImage` varchar(500),
	`images` text,
	`status` enum('upcoming','ongoing','past') NOT NULL DEFAULT 'upcoming',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `exhibitions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('general','space_rental','event','artwork','workshop','collaboration') NOT NULL,
	`name` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`company` varchar(200),
	`subject` varchar(200),
	`message` text NOT NULL,
	`referenceId` int,
	`status` enum('new','in_progress','resolved','closed') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `spaceReservations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`spaceId` int NOT NULL,
	`userId` int,
	`guestName` varchar(100) NOT NULL,
	`guestEmail` varchar(320) NOT NULL,
	`guestPhone` varchar(50),
	`reservationDate` date NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`purpose` text,
	`numberOfGuests` int DEFAULT 1,
	`status` enum('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
	`totalPrice` decimal,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `spaceReservations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `spaces` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(10) NOT NULL,
	`name` varchar(100) NOT NULL,
	`nameJa` varchar(100) NOT NULL,
	`location` enum('59rakuji','syuuun') NOT NULL,
	`description` text,
	`descriptionJa` text,
	`capacity` int,
	`pricePerHour` decimal,
	`pricePerDay` decimal,
	`amenities` text,
	`images` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `spaces_id` PRIMARY KEY(`id`),
	CONSTRAINT `spaces_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `workshopBookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`userId` int,
	`guestName` varchar(100) NOT NULL,
	`guestEmail` varchar(320) NOT NULL,
	`guestPhone` varchar(50),
	`numberOfParticipants` int NOT NULL DEFAULT 1,
	`totalPrice` decimal NOT NULL,
	`status` enum('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
	`paymentStatus` enum('unpaid','paid','refunded') NOT NULL DEFAULT 'unpaid',
	`stripePaymentId` varchar(255),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workshopBookings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workshopSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`workshopTypeId` int NOT NULL,
	`spaceId` int,
	`sessionDate` date NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`availableSpots` int NOT NULL,
	`bookedSpots` int NOT NULL DEFAULT 0,
	`instructorName` varchar(100),
	`status` enum('scheduled','full','cancelled','completed') NOT NULL DEFAULT 'scheduled',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workshopSessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workshopTypes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(50) NOT NULL,
	`name` varchar(100) NOT NULL,
	`nameJa` varchar(100) NOT NULL,
	`description` text,
	`descriptionJa` text,
	`duration` int,
	`maxParticipants` int,
	`price` decimal NOT NULL,
	`images` text,
	`materials` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workshopTypes_id` PRIMARY KEY(`id`),
	CONSTRAINT `workshopTypes_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','artist') NOT NULL DEFAULT 'user';