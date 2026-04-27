<script setup lang="ts">
const route = useRoute();
const slug = computed(() => route.params.slug);

const { data } = await useFetch(() => `/api/entry/${slug.value}`);

if (data === undefined || Object.keys(data).length === 0) {
    const locale = useLocaleRoute();
    navigateTo(locale("/404"));
}

const { locale } = useI18n();
const translated = computed(() => data.value?.translations.find(v => locale.value.startsWith(v!.language)));
</script>

<template>
    <main class="bg-blue-900 m-4 p-4 rounded">
        <h1 class="font-bold text-3xl">{{ translated?.title ?? data?.entry.title }}</h1>
        <p>{{ translated?.longDescription ?? translated?.description ?? data?.entry.longDescription ?? data?.entry.description }}</p>
        <h2 class="text-2xl font-bold pt-2 pb-1" v-if="data!.categories.length > 0">{{ $t("categories") }}</h2>
        <div class="flex gap-2">
            <div v-for="name in data?.categories.map(v => v?.name)"
                class="inline-block px-3 py-1 bg-blue-700 rounded-2xl">{{ name }}</div>
        </div>
        <h2 class="text-2xl font-bold pt-2 pb-1" v-if="data!.brandNames.length > 0">{{ $t("brandNames") }}</h2>
        <div class="flex gap-2">
            <div v-for="name in data?.brandNames.map(v => v?.name)"
                class="inline-block px-3 py-1 bg-blue-700 rounded-2xl">{{ name }}</div>
        </div>
    </main>
</template>