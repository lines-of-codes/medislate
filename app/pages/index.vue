<script setup lang="ts">
definePageMeta({
    layout: "landing"
});
</script>

<template>
    <NavBar transparent :show-search="false" />
    <main
        class="text-center flex flex-col justify-center gap-2 h-screen bg-linear-to-b from-theme-blue to-theme-cornflower">
        <h1 class="text-3xl font-bold">Medislate</h1>
        <p><b>Please</b> consult with a pharmacist before deciding about your medication</p>
        <div class="flex justify-center pt-1">
            <SearchBox />
        </div>
    </main>
    <Footer />
</template>
