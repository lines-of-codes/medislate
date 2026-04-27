<template>
    <form class="h-navscreen flex flex-col justify-center items-center gap-2">
        <h1 class="text-2xl font-bold">{{ $t("signIn") }}</h1>
        <div class="grid grid-cols-[84px_1fr] gap-y-2 gap-x-4 items-center">
            <label for="email">{{ $t("email") }}</label>
            <input type="text" name="email" id="email" class="input">

            <label for="password">{{ $t("password") }}</label>
            <input type="password" name="password" id="password" class="input">
        </div>
        <button type="submit" class="bg-slate-800 border-slate-700 border px-2 py-1 rounded">{{ $t("signIn") }}</button>
        <p>{{ $t("dontHaveAccount") }} <NuxtLinkLocale href="/signup" class="underline">{{ $t("signUpHere") }}</NuxtLinkLocale></p>
    </form>
</template>
