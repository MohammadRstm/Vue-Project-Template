<template>
  <transition name="toast-slide">
    <div v-if="visible" :class="['toast', type]">
      
      <div class="toast-content">
        <span class="toast-title">{{ title }}</span>
        <p class="toast-message">{{ message }}</p>
      </div>

      <button class="toast-close" @click="closeToast">
        x
      </button>

    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'info' // success | error | info
  },
  title: {
    type: String,
    default: 'Notification'
  },
  message: {
    type: String,
    default: ''
  },
  duration: {
    type: Number,
    default: 2000
  }
});

const emit = defineEmits(['update:show']);

const visible = ref(false);

watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      visible.value = true;

      setTimeout(() => {
        closeToast();
      }, props.duration);
    }
  }
);

const closeToast = () => {
  visible.value = false;

  setTimeout(() => {
    emit('update:show', false);
  }, 300);
};
</script>

<style src="../styles/notification.css"></style>