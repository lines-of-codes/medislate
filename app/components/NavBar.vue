<script setup lang="ts">
const { showSearch = true, transparent = false } = defineProps<{
    showSearch?: boolean,
    transparent?: boolean
}>();

const { locale, locales, setLocale } = useI18n();
const switchLocalePath = useSwitchLocalePath();

function languageSet(e: Event) {
    const newLocale: any = (e.target as HTMLSelectElement).value;
    window.location.href = switchLocalePath(newLocale);
}
</script>

<template>
    <nav :class="`${transparent ? '' : 'bg-blue-950 '}text-white px-4 py-2 flex justify-between items-center fixed w-full top-0`">
        <NuxtLinkLocale class="text-xl font-bold leading-5" href="/">Medislate</NuxtLinkLocale>
        <div class="flex" v-if="showSearch">
            <SearchBox />
        </div>
        <div class="flex gap-4 py-2">
            <NuxtLinkLocale href="signin">{{ $t("signIn") }}</NuxtLinkLocale>
            <select v-model="locale" @change="languageSet" id="siteLanguageSelect">
                <option v-for="locale in locales" :key="locale.code" :value="locale.code">
                    {{ locale.name }}
                </option>
            </select>
        </div>
    </nav>
</template>
