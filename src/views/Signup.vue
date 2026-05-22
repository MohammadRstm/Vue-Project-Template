<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRoute } from 'vue-router';
import api from '@/services/api';

const name = ref('');
const email = ref('');
const password = ref('');

const router = useRoute();

const signup = async () => {
    const resp = await api.post(`/auth/register`, {
        name: name.value,
        email: email.value,
        password: password.value
    });

    localStorage.setItem('token', resp.data.data.token);
    router.replace("/login");
}
</script>

<template>
    <div class="auth-container">

        <form class="auth-card">

            <h1>Create Account</h1>

            <input
                type="text"
                placeholder="Name"
                v-model="name"
            />

            <input
                type="email"
                placeholder="Email"
                v-model="email"
            />

            <input
                type="password"
                placeholder="Password"
                v-model="password"
            />

            <button type="button" @click="signup">
                Sign Up
            </button>

        </form>

    </div>
</template>

<style scoped src="../styles/auth.css"></style>