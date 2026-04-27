import { integer, pgTable, serial, varchar, timestamp, date, char, text, primaryKey, unique, pgEnum, boolean } from "drizzle-orm/pg-core";

/// Gender assigned at birth
export const genderEnum = pgEnum("gender", ["male", "female"]);

export const rolesTable = pgTable("roles", {
    id: serial().primaryKey(),
    name: text().notNull(),
    owner: boolean().notNull().default(false),
    admin: boolean().notNull().default(false),
    edit: boolean().notNull().default(false)
});

export const usersTable = pgTable("users", {
    id: serial().primaryKey(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
    birthday: date(),
    nationality: varchar({ length: 63 }),
    gender: genderEnum(),
    roles: integer().references(() => rolesTable.id)
});

// Medicine Entry (In English)
export const entriesTable = pgTable("entries", {
    id: serial().primaryKey(),
    slug: varchar({ length: 255 }).notNull().unique(),
    title: text().notNull(),
    description: text(),
    longDescription: text("long_description"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// Medicine Translations
export const translationsTable = pgTable("translations", {
    id: serial().primaryKey(),
    entryId: integer("entry_id").references(() => entriesTable.id).notNull(),
    language: varchar({ length: 5 }).notNull(), // language code such as en-US, fr-CA
    title: text().notNull(),
    description: text(),
    longDescription: text("long_description"),
}, (t) => [unique().on(t.entryId, t.language)]);

// Alternative Names (Differ from above being a formal/proper translation)
export const alternativeNamesTable = pgTable("alternative_names", {
    id: serial().primaryKey(),
    entryId: integer("entry_id").references(() => entriesTable.id).notNull(),
    locale: varchar({ length: 5 }).notNull(),
    name: text().notNull()
});

export const categoriesTable = pgTable("categories", {
    id: serial().primaryKey(),
    name: text().notNull().unique()
});

export const categoryTranslationsTable = pgTable("category_translations", {
    id: serial().primaryKey(),
    categoryId: integer("category_id").references(() => categoriesTable.id).notNull(),
    language: varchar({ length: 5 }).notNull(),
    name: text().notNull()
}, (t) => [unique().on(t.categoryId, t.language)]);

export const itemCategoriesTable = pgTable("item_categories", {
    entryId: integer("entry_id").references(() => entriesTable.id).notNull(),
    categoryId: integer("category_id").references(() => categoriesTable.id).notNull(),
}, (t) => [primaryKey({ columns: [t.entryId, t.categoryId] })]);

export const ingredientsTable = pgTable("ingredients", {
    id: serial().primaryKey(),
    entryId: integer("entry_id").references(() => entriesTable.id).notNull(),
    name: text().notNull(),
    amount: text()
});

export const ingredientTranslationsTable = pgTable("ingredient_translations", {
    id: serial().primaryKey(),
    ingredientId: integer("ingredient_id").references(() => ingredientsTable.id).notNull(),
    language: varchar({ length: 5 }).notNull(),
    name: text().notNull(),
}, (t) => [unique().on(t.ingredientId, t.language)]);

export const brandNamesTable = pgTable("brand_names", {
    id: serial().primaryKey(),
    entryId: integer("entry_id").references(() => entriesTable.id).notNull(),
    locale: varchar({ length: 5 }),
    name: text().notNull(),
});
