import { drizzle } from 'drizzle-orm/node-postgres';

const runtimeConfig = useRuntimeConfig();
export const db = drizzle({
    connection: runtimeConfig.databaseUrl,
    casing: "snake_case"
});
