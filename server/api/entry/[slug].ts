import { db } from "#server/db";
import { brandNamesTable, categoriesTable, entriesTable, itemCategoriesTable, translationsTable } from "#server/db/schema";
import { eq } from "drizzle-orm";
import { removeDupes } from "#shared/utils/array";

export default defineEventHandler(async (event) => {
	const slug = getRouterParam(event, "slug");

	if (slug === undefined) {
        setResponseStatus(event, 400);
        return;
    }

    const entry = await db.select().from(entriesTable).where(eq(entriesTable.slug, slug));

    if (entry.length === 0) {
        setResponseStatus(event, 404);
        return;
    }

    const hell = await db
		.select()
		.from(itemCategoriesTable)
		.where(eq(itemCategoriesTable.entryId, entry[0]!.id))
        .leftJoin(entriesTable, eq(entriesTable.id, itemCategoriesTable.entryId))
		.leftJoin(categoriesTable, eq(itemCategoriesTable.categoryId, categoriesTable.id))
		.leftJoin(brandNamesTable, eq(entriesTable.id, brandNamesTable.entryId))
        .leftJoin(translationsTable, eq(entriesTable.id, translationsTable.entryId));

    const response = {
        entry: entry[0]!,
        categories: removeDupes(hell.map(v => v.categories)),
        brandNames: hell[0]?.brand_names === null ? [] : removeDupes(hell.map(v => v.brand_names)),
        translations: removeDupes(hell.map(v => v.translations))
    };

	return response;
});
