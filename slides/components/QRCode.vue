<script setup lang="ts">
import { useQRCode } from "@vueuse/integrations/useQRCode";

const props = defineProps<{
    data: string
}>();
const qrcode = useQRCode(props.data);
</script>

<template>
    <img :src="qrcode" alt="QR Code" />
</template>