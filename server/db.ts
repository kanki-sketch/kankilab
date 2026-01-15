import { eq, and, gte, lte, not, desc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users,
  spaces, InsertSpace, Space,
  spaceReservations, InsertSpaceReservation, SpaceReservation,
  workshopTypes, InsertWorkshopType, WorkshopType,
  workshopSessions, InsertWorkshopSession, WorkshopSession,
  workshopBookings, InsertWorkshopBooking, WorkshopBooking,
  artists, InsertArtist, Artist,
  artworks, InsertArtwork, Artwork,
  exhibitions, InsertExhibition, Exhibition,
  inquiries, InsertInquiry, Inquiry,
  spaceOperatingHours, InsertSpaceOperatingHours, SpaceOperatingHours,
  spaceAvailabilityBlocks, InsertSpaceAvailabilityBlock, SpaceAvailabilityBlock,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ User Functions ============
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Space Functions ============
export async function getAllSpaces() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(spaces).where(eq(spaces.isActive, true));
}

export async function getSpaceByCode(code: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(spaces).where(eq(spaces.code, code)).limit(1);
  return result[0];
}

export async function createSpaceReservation(data: InsertSpaceReservation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(spaceReservations).values(data);
  return result;
}

export async function getSpaceReservationsByDate(spaceId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(spaceReservations)
    .where(and(
      eq(spaceReservations.spaceId, spaceId),
      eq(spaceReservations.reservationDate, new Date(date))
    ));
}

// ============ Workshop Functions ============
export async function getAllWorkshopTypes() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(workshopTypes).where(eq(workshopTypes.isActive, true));
}

export async function getWorkshopTypeBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(workshopTypes).where(eq(workshopTypes.slug, slug)).limit(1);
  return result[0];
}

export async function createWorkshopBooking(data: InsertWorkshopBooking) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(workshopBookings).values(data);
  return result;
}

// ============ Artist & Artwork Functions ============
export async function getAllArtists() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(artists).where(eq(artists.isActive, true));
}

export async function getAllArtworks(options?: { featured?: boolean; status?: string }) {
  const db = await getDb();
  if (!db) return [];
  
  let query = db.select().from(artworks);
  
  if (options?.featured) {
    query = query.where(eq(artworks.isFeatured, true)) as typeof query;
  }
  if (options?.status) {
    query = query.where(eq(artworks.status, options.status as "available" | "sold" | "reserved" | "not_for_sale")) as typeof query;
  }
  
  return query.orderBy(desc(artworks.createdAt));
}

export async function getArtworkById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);
  return result[0];
}

export async function getArtworksByArtist(artistId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(artworks).where(eq(artworks.artistId, artistId));
}

// ============ Exhibition Functions ============
export async function getAllExhibitions() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(exhibitions).orderBy(desc(exhibitions.startDate));
}

export async function getExhibitionsByStatus(status: "upcoming" | "ongoing" | "past") {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(exhibitions)
    .where(eq(exhibitions.status, status))
    .orderBy(desc(exhibitions.startDate));
}

// ============ Inquiry Functions ============
export async function createInquiry(data: InsertInquiry) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(inquiries).values(data);
  return result;
}

export async function getAllInquiries() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
}


// ============ Space Operating Hours Functions ============
export async function getSpaceOperatingHours(spaceId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(spaceOperatingHours).where(eq(spaceOperatingHours.spaceId, spaceId));
}

export async function upsertSpaceOperatingHours(hours: InsertSpaceOperatingHours) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(spaceOperatingHours).values(hours).onDuplicateKeyUpdate({
    set: {
      openTime: hours.openTime,
      closeTime: hours.closeTime,
      isClosed: hours.isClosed,
    },
  });
}

// ============ Space Availability Blocks Functions ============
export async function getSpaceAvailabilityBlocks(spaceId: number, startDate?: string, endDate?: string) {
  const db = await getDb();
  if (!db) return [];
  
  // Build conditions
  const conditions: any[] = [eq(spaceAvailabilityBlocks.spaceId, spaceId)];
  
  if (startDate && endDate) {
    conditions.push(sql`${spaceAvailabilityBlocks.startDate} <= ${endDate}`);
    conditions.push(sql`${spaceAvailabilityBlocks.endDate} >= ${startDate}`);
  }
  
  return db.select().from(spaceAvailabilityBlocks).where(and(...conditions) as any);
}

export async function createSpaceAvailabilityBlock(block: InsertSpaceAvailabilityBlock) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(spaceAvailabilityBlocks).values(block);
}

export async function deleteSpaceAvailabilityBlock(blockId: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.delete(spaceAvailabilityBlocks).where(eq(spaceAvailabilityBlocks.id, blockId));
}

// ============ Space Availability Check Functions ============
export async function getSpaceReservationsForDateRange(spaceId: number, startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(spaceReservations)
    .where(
      and(
        eq(spaceReservations.spaceId, spaceId),
        sql`${spaceReservations.reservationDate} >= ${startDate}`,
        sql`${spaceReservations.reservationDate} <= ${endDate}`,
        not(eq(spaceReservations.status, "cancelled"))
      ) as any
    );
}
