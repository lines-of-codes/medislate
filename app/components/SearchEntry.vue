<script setup lang="ts">
import type { PlainSearchEntry } from './meilisearch';

const props = defineProps<{
    entry: PlainSearchEntry,
    url: string
}>();

const matchedAlts = computed(() => Object.values(props.entry.alternatives).flat().filter(alt => alt.includes("<mark>")));
</script>

<template>
    <NuxtLinkLocale class="even:border-y even:border-slate-600 py-2 px-4 hover:bg-slate-700 rounded transition cursor-pointer"
        :href="$props.url">
        <div>
            <span class="font-bold" v-html="$props.entry.title"></span>
            <span v-if="matchedAlts.length > 0" class="text-sm">
                (<span v-for="alt in matchedAlts" v-html="alt"></span>)
            </span>
        </div>
        <p v-html="$props.entry.description"></p>
    </NuxtLinkLocale>
</template>