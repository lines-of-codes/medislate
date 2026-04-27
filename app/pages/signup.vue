<script setup lang="ts">
import nationalities from "../data/nationalities.json";

const form = reactive({
    name: "",
    email: "",
    password: "",
    birthday: "",
    nationality: "",
    gender: ""
});

function formSubmit() {
    console.log(form);
}
</script>

<template>
    <form class="h-navscreen flex flex-col justify-center items-center gap-2" @submit.prevent="formSubmit">
        <h1 class="text-2xl font-bold">{{ $t("signUp") }}</h1>
        <div class="grid grid-cols-[1fr_2fr] gap-y-2 gap-x-4 items-center">
            <label for="name">{{ $t("fullName") }}</label>
            <input type="text" name="name" id="name" class="input" v-model="form.name" required>

            <label>{{ $t("gender") }}</label>
            <div>
                <div class="flex gap-1">
                    <input type="radio" name="gender" id="maleGender" value="male" v-model="form.gender">
                    <label for="maleGender" class="pr-2">{{ $t("male") }}</label>

                    <input type="radio" name="gender" id="femaleGender" value="female" v-model="form.gender">
                    <label for="femaleGender">{{ $t("female") }}</label>
                </div>
                
                <div class="text-gray-400">{{ $t("birthGender") }}</div>
            </div>

            <label for="dateOfBirth">{{ $t("dateOfBirth") }}</label>
            <input type="date" name="dateOfBirth" id="dateOfBirth" class="input" v-model="form.birthday" required>

            <label for="nationality">{{ $t("nationality") }}</label>
            <select name="nationality" id="nationality" class="input" v-model="form.nationality" required>
                <option v-for="item in nationalities">{{ item }}</option>
            </select>

            <label for="email">{{ $t("email") }}</label>
            <input type="text" name="email" id="email" class="input" pattern=".+@.+\..+" v-model="form.email" required>

            <label for="password">{{ $t("password") }}</label>
            <input type="password" name="password" id="password" class="input" v-model="form.password" required>
        </div>
        <button type="submit" class="bg-slate-800 border-slate-700 border px-2 py-1 rounded">{{ $t("signUp") }}</button>
        <p>{{ $t("haveAccount") }} <NuxtLinkLocale to="/signin" class="underline">{{ $t("signInHere") }}</NuxtLinkLocale></p>
    </form>
</template>
