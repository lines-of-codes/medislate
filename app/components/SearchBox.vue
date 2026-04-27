<script setup lang="ts">
import type { PlainSearchEntry, SearchResult } from "./meilisearch";

const config = useRuntimeConfig();
const errMsg = ref("");
const procTime = ref(-1);
const hits = ref([] as PlainSearchEntry[]);
const showResults = ref(false);

async function onQueryChange(e: InputEvent) {
    const query = (e.target as HTMLInputElement).value;

    const resp = await fetch(
        `${config.public.meilisearchUrl}/indexes/medislate/search`, {
        headers: new Headers({
            "Content-Type": "application/json",
            "Authorization": `Bearer ${config.public.meilisearchApiKey}`
        }),
        method: "POST",
        body: JSON.stringify({
            q: query,
            attributesToHighlight: ["title", "description"],
            highlightPreTag: "<mark>",
            highlightPostTag: "</mark>"
        })
    });
    const data: SearchResult = await resp.json();

    if (!resp.ok) {
        errMsg.value = "An error occurred while performing search!";
        console.log(data);
    }

    hits.value = data.hits.map((v) => v._formatted);
    procTime.value = data.processingTimeMs;
}

function onFocusIn() {
    showResults.value = true;
}

function onFocusOut() {
    showResults.value = false;
}
</script>

<template>
    <input type="search"
        class="px-2 py-1 border border-slate-700 bg-slate-800 rounded-l outline-none focus:border-slate-600 focus:bg-slate-750 transition"
        :placeholder="$t('searchPlaceholder')" @input="onQueryChange" @focus="onFocusIn" @focusout="onFocusOut" />
    <button class="px-2 border-y border-r bg-slate-800 border-slate-700 rounded-r"><i class="bi bi-search" role="img"
            aria-label="Search"></i></button>
    <SearchHits :class="`${showResults ? 'block' : 'hidden'} focus-within:block!`">
        <p v-if="errMsg">{{ errMsg }}</p>
        <template v-if="hits.length > 0">
            <SearchEntry v-for="entry in hits" :key="entry.id" :entry="entry" :url="`/entry/${entry.slug}`" />
        </template>
        <p v-else class="px-4 py-2">No search results.</p>
        <p v-if="procTime != -1" class="px-4 py-1 border-t border-slate-600">Processed in {{ procTime === 0 ? "<1" :
            procTime }}ms</p>
    </SearchHits>
</template>