<template>
    <form class="h-navscreen flex flex-col justify-center items-center gap-2">
        <h1 class="text-2xl font-bold">Sign in</h1>
        <div class="grid grid-cols-[84px_1fr] gap-y-2 gap-x-4 items-center">
            <label for="email">Email</label>
            <input type="text" name="email" id="email" class="input">

            <label for="password">Password</label>
            <input type="password" name="password" id="password" class="input">
        </div>
        <button type="submit" class="bg-slate-800 border-slate-700 border px-2 py-1 rounded">Sign in</button>
        <p>Don't have an account yet? <a href="/signup" class="underline">Sign up here.</a></p>
    </form>
</template>
