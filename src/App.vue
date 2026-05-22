<script setup lang="ts">
import { RouterView } from 'vue-router';
import Header from './components/Header.vue';
import { useToast } from './composables/useToast';
import Notification from './components/Notification.vue'

const toast = useToast();

</script>

<template>
  <Header />
  <RouterView />
  <Notification
    v-model:show="toast.show"
    :type="toast.type"
    :title="toast.title"
    :message="toast.message"
  />
</template>
