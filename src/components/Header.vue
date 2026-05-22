<script setup></script>

<template>
  <header class="header">
    <nav class="navbar">
      
      <RouterLink to="/" class="logo">
        TODO List
      </RouterLink>

      <ul class="nav-links">
        <li>
          <RouterLink to="/about">About Us</RouterLink>
        </li>

        <li>
          <RouterLink to="/signup">Signup</RouterLink>
        </li>

        <li>
          <RouterLink to="/login" class="login-btn">
            Login
          </RouterLink>
        </li>
      </ul>

    </nav>
  </header>
</template>

<style scoped src="../styles/header.css"></style>