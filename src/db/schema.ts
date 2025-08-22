import { sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  serial,
  timestamp,
  bigint,
  index,
} from "drizzle-orm/pg-core";

const advocates = pgTable("advocates", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  city: text("city").notNull(),
  degree: text("degree").notNull(),
  specialties: jsonb("specialties").default([]).notNull(),
  yearsOfExperience: integer("years_of_experience").notNull(),
  phoneNumber: bigint("phone_number", { mode: "number" }).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => {
  return {
    // Indexes for better search performance
    firstNameIdx: index("first_name_idx").on(table.firstName),
    lastNameIdx: index("last_name_idx").on(table.lastName),
    cityIdx: index("city_idx").on(table.city),
    degreeIdx: index("degree_idx").on(table.degree),
    experienceIdx: index("experience_idx").on(table.yearsOfExperience),
    createdAtIdx: index("created_at_idx").on(table.createdAt),
    // Composite index for common search patterns
    nameSearchIdx: index("name_search_idx").on(table.firstName, table.lastName),
    locationDegreeIdx: index("location_degree_idx").on(table.city, table.degree),
    // GIN index for JSON specialties for efficient array searches
    specialtiesIdx: index("specialties_gin_idx").using('gin', table.specialties),
  };
});

export { advocates };
