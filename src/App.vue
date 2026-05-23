<script setup lang="ts">
import { RouterView } from 'vue-router';
import Header from './components/Header.vue';
import { useToast } from './composables/useToast';
import Notification from './components/Notification.vue'
import { watch } from 'vue';

const toast = useToast();

</script>

<template>
  <Header />
  <RouterView />
  <Notification
    v-model:show="toast.state.show"
    :type="toast.state.type"
    :title="toast.state.title"
    :message="toast.state.message"
  />
</template>
