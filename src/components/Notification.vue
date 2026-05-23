<template>
  <transition name="toast-slide">
    <div v-if="show" :class="['toast', type]">

      <div class="toast-icon">
        <span v-if="type === 'success'">✓</span>
        <span v-else-if="type === 'error'">!</span>
        <span v-else>i</span>
      </div>

      <div class="toast-content">
        <span class="toast-title">{{ title }}</span>
        <p class="toast-message">{{ message }}</p>
      </div>

      <button class="toast-close" @click="close">
        x
      </button>

      <div
        class="toast-progress"
        :style="{ animationDuration: duration + 'ms' }"
      />

    </div>
  </transition>
</template>

<script setup>
import { watch } from 'vue';

const props = defineProps({
  show: Boolean,
  type: String,
  title: String,
  message: String,
  duration: {
    type: Number,
    default: 2000
  }
});

const emit = defineEmits(['update:show']);

let timer = null;

watch(
  () => props.show,
  (val) => {

    if (val) {

      clearTimeout(timer);

      timer = setTimeout(() => {
        emit('update:show', false);
      }, props.duration);
    }
  }
);

const close = () => {
  clearTimeout(timer);
  emit('update:show', false);
};
</script>

<style scoped src="../styles/notification.css"></style>