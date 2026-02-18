import { boolean, pgTable, varchar } from "drizzle-orm/pg-core";

export const zipCodesTable = pgTable("zip_codes", {
  zipCode: varchar({ length: 8 }).primaryKey(),
  street: varchar().notNull(),
  neighborhood: varchar().notNull(),
  city: varchar().notNull(),
  state: varchar().notNull(),
  isFavorited: boolean().default(false)
});

export type ZipCode = typeof zipCodesTable.$inferSelect