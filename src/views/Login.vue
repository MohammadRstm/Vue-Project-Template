<script setup>
import { ref } from 'vue';
import {  useRouter } from 'vue-router';
import { useToast } from '@/composables/useToast';
import api from '@/services/api';

const email = ref('');
const password = ref('');

const router = useRouter();
const toast = useToast();

const login = async () => {
    const resp = await api.post(`/auth/login`, {
        email: email.value,
        password: password.value
    });

    localStorage.setItem('token', resp.data.data.token);

    toast.triggerToast(
        'Success',// title
        'Logged in successfully',// message
        'success'// type
    );

    setTimeout(()=>{
        // wait beofre heading to landing for toast
    } , 2000);

    router.replace("/landing");
    
}
</script>

<template>
    <div class="auth-container">

        <form class="auth-card">

            <h1>Login</h1>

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

            <button type="button" @click="login">
                Login
            </button>
            Don't have an account?<RouterLink to="/signup">signup</RouterLink>

        </form>

    </div>
</template>

<style scoped src="../styles/auth.css"></style>