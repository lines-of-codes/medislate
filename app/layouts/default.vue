<script setup lang="ts">
import "bootstrap-icons/font/bootstrap-icons.min.css";
</script>

<template>
    <NavBar />
    <div class="mt-14 flex flex-col">
        <slot />
    </div>
    <Footer />
</template>
