import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, date } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "artist"]).default("user").notNull(),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Spaces - 10 spaces across two locations
 * 59 Rakuji (Chiba): Space A-G
 * Syuuun (Kyoto): Space H-J
 */
export const spaces = mysqlTable("spaces", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 10 }).notNull().unique(), // A, B, C, ... J
  name: varchar("name", { length: 100 }).notNull(),
  nameJa: varchar("nameJa", { length: 100 }).notNull(),
  location: mysqlEnum("location", ["59rakuji", "syuuun"]).notNull(),
  description: text("description"),
  descriptionJa: text("descriptionJa"),
  capacity: int("capacity"),
  pricePerHour: decimal("pricePerHour", { precision: 10, scale: 0 }),
  pricePerDay: decimal("pricePerDay", { precision: 10, scale: 0 }),
  amenities: text("amenities"), // JSON array of amenities
  images: text("images"), // JSON array of image URLs
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Space = typeof spaces.$inferSelect;
export type InsertSpace = typeof spaces.$inferInsert;

/**
 * Space Reservations
 */
export const spaceReservations = mysqlTable("spaceReservations", {
  id: int("id").autoincrement().primaryKey(),
  spaceId: int("spaceId").notNull(),
  userId: int("userId"),
  guestName: varchar("guestName", { length: 100 }).notNull(),
  guestEmail: varchar("guestEmail", { length: 320 }).notNull(),
  guestPhone: varchar("guestPhone", { length: 50 }),
  reservationDate: date("reservationDate").notNull(),
  startTime: varchar("startTime", { length: 10 }).notNull(), // HH:MM format
  endTime: varchar("endTime", { length: 10 }).notNull(),
  purpose: text("purpose"),
  numberOfGuests: int("numberOfGuests").default(1),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled", "completed"]).default("pending").notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 0 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpaceReservation = typeof spaceReservations.$inferSelect;
export type InsertSpaceReservation = typeof spaceReservations.$inferInsert;

/**
 * Workshop Types
 * - Shippo-yaki (七宝焼き) - Cloisonné enamel
 * - Etsuke (絵付け) - Ceramic painting
 * - Pâte de Verre (パート・ド・ヴェール) - Glass paste technique
 */
export const workshopTypes = mysqlTable("workshopTypes", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  nameJa: varchar("nameJa", { length: 100 }).notNull(),
  description: text("description"),
  descriptionJa: text("descriptionJa"),
  duration: int("duration"), // in minutes
  maxParticipants: int("maxParticipants"),
  price: decimal("price", { precision: 10, scale: 0 }).notNull(),
  images: text("images"), // JSON array of image URLs
  materials: text("materials"), // JSON array of materials provided
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WorkshopType = typeof workshopTypes.$inferSelect;
export type InsertWorkshopType = typeof workshopTypes.$inferInsert;

/**
 * Workshop Sessions - Scheduled workshop instances
 */
export const workshopSessions = mysqlTable("workshopSessions", {
  id: int("id").autoincrement().primaryKey(),
  workshopTypeId: int("workshopTypeId").notNull(),
  spaceId: int("spaceId"),
  sessionDate: date("sessionDate").notNull(),
  startTime: varchar("startTime", { length: 10 }).notNull(),
  endTime: varchar("endTime", { length: 10 }).notNull(),
  availableSpots: int("availableSpots").notNull(),
  bookedSpots: int("bookedSpots").default(0).notNull(),
  instructorName: varchar("instructorName", { length: 100 }),
  status: mysqlEnum("status", ["scheduled", "full", "cancelled", "completed"]).default("scheduled").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WorkshopSession = typeof workshopSessions.$inferSelect;
export type InsertWorkshopSession = typeof workshopSessions.$inferInsert;

/**
 * Workshop Bookings
 */
export const workshopBookings = mysqlTable("workshopBookings", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  userId: int("userId"),
  guestName: varchar("guestName", { length: 100 }).notNull(),
  guestEmail: varchar("guestEmail", { length: 320 }).notNull(),
  guestPhone: varchar("guestPhone", { length: 50 }),
  numberOfParticipants: int("numberOfParticipants").default(1).notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 0 }).notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled", "completed"]).default("pending").notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["unpaid", "paid", "refunded"]).default("unpaid").notNull(),
  stripePaymentId: varchar("stripePaymentId", { length: 255 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WorkshopBooking = typeof workshopBookings.$inferSelect;
export type InsertWorkshopBooking = typeof workshopBookings.$inferInsert;

/**
 * Artists
 */
export const artists = mysqlTable("artists", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  name: varchar("name", { length: 100 }).notNull(),
  nameJa: varchar("nameJa", { length: 100 }),
  bio: text("bio"),
  bioJa: text("bioJa"),
  profileImage: varchar("profileImage", { length: 500 }),
  website: varchar("website", { length: 255 }),
  instagram: varchar("instagram", { length: 100 }),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Artist = typeof artists.$inferSelect;
export type InsertArtist = typeof artists.$inferInsert;

/**
 * Artworks
 */
export const artworks = mysqlTable("artworks", {
  id: int("id").autoincrement().primaryKey(),
  artistId: int("artistId").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  titleJa: varchar("titleJa", { length: 200 }),
  description: text("description"),
  descriptionJa: text("descriptionJa"),
  medium: varchar("medium", { length: 100 }), // e.g., "Oil on canvas", "Ceramic"
  dimensions: varchar("dimensions", { length: 100 }), // e.g., "50x70cm"
  year: int("year"),
  price: decimal("price", { precision: 10, scale: 0 }),
  currency: varchar("currency", { length: 3 }).default("JPY"),
  images: text("images"), // JSON array of image URLs
  aiGeneratedPreview: varchar("aiGeneratedPreview", { length: 500 }), // AI-generated concept preview
  status: mysqlEnum("status", ["available", "sold", "reserved", "not_for_sale"]).default("available").notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Artwork = typeof artworks.$inferSelect;
export type InsertArtwork = typeof artworks.$inferInsert;

/**
 * Exhibitions - Online and offline exhibitions
 */
export const exhibitions = mysqlTable("exhibitions", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  titleJa: varchar("titleJa", { length: 200 }),
  description: text("description"),
  descriptionJa: text("descriptionJa"),
  type: mysqlEnum("type", ["online", "offline", "hybrid"]).notNull(),
  startDate: date("startDate").notNull(),
  endDate: date("endDate").notNull(),
  location: varchar("location", { length: 200 }),
  vrTourUrl: varchar("vrTourUrl", { length: 500 }),
  coverImage: varchar("coverImage", { length: 500 }),
  images: text("images"), // JSON array
  status: mysqlEnum("status", ["upcoming", "ongoing", "past"]).default("upcoming").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Exhibition = typeof exhibitions.$inferSelect;
export type InsertExhibition = typeof exhibitions.$inferInsert;

/**
 * Inquiries - General contact and service inquiries
 */
export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["general", "space_rental", "event", "artwork", "workshop", "collaboration"]).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  company: varchar("company", { length: 200 }),
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  referenceId: int("referenceId"), // Related space/artwork/workshop ID
  status: mysqlEnum("status", ["new", "in_progress", "resolved", "closed"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

/**
 * Space Operating Hours - Define when each space is available
 */
export const spaceOperatingHours = mysqlTable("spaceOperatingHours", {
  id: int("id").autoincrement().primaryKey(),
  spaceId: int("spaceId").notNull(),
  dayOfWeek: int("dayOfWeek").notNull(), // 0=Sunday, 1=Monday, ..., 6=Saturday
  openTime: varchar("openTime", { length: 10 }).notNull(), // HH:MM format
  closeTime: varchar("closeTime", { length: 10 }).notNull(), // HH:MM format
  isClosed: boolean("isClosed").default(false).notNull(), // true if space is closed on this day
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpaceOperatingHours = typeof spaceOperatingHours.$inferSelect;
export type InsertSpaceOperatingHours = typeof spaceOperatingHours.$inferInsert;

/**
 * Space Availability Blocks - Block out specific dates/times when space is unavailable
 * (maintenance, private events, holidays, etc.)
 */
export const spaceAvailabilityBlocks = mysqlTable("spaceAvailabilityBlocks", {
  id: int("id").autoincrement().primaryKey(),
  spaceId: int("spaceId").notNull(),
  startDate: date("startDate").notNull(),
  endDate: date("endDate").notNull(),
  startTime: varchar("startTime", { length: 10 }), // Optional: null means all day
  endTime: varchar("endTime", { length: 10 }), // Optional: null means all day
  reason: varchar("reason", { length: 200 }), // e.g., "Maintenance", "Private Event"
  isRecurring: boolean("isRecurring").default(false).notNull(), // For recurring blocks (e.g., annual holidays)
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpaceAvailabilityBlock = typeof spaceAvailabilityBlocks.$inferSelect;
export type InsertSpaceAvailabilityBlock = typeof spaceAvailabilityBlocks.$inferInsert;
