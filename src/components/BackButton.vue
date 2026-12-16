<template>
  <div ref="backComponent">
    <component
      :is="type === 'link' ? 'router-link' : 'button'"
      :to="type === 'link' ? to : undefined"
      class="backComponent"
      @mouseenter="anim.in"
      @mouseleave="anim.out"
      @click="type !== 'link' ? $emit('click') : null"
    >
      <svg class="backComponent__icon backComponent__icon--before" width="15" height="13" viewBox="0 0 15 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.5 7.25C13.9142 7.25 14.25 6.91421 14.25 6.5C14.25 6.08579 13.9142 5.75 13.5 5.75L13.5 7.25ZM0.46967 5.96967C0.176777 6.26256 0.176777 6.73744 0.46967 7.03033L5.24264 11.8033C5.53553 12.0962 6.01041 12.0962 6.3033 11.8033C6.59619 11.5104 6.59619 11.0355 6.3033 10.7426L2.06066 6.5L6.3033 2.25736C6.59619 1.96447 6.59619 1.48959 6.3033 1.1967C6.01041 0.903805 5.53553 0.903805 5.24264 1.1967L0.46967 5.96967Z" fill="#202020" />
      </svg>
      <p class="backComponent__text"><span>{{ label }}</span></p>
      <svg class="backComponent__icon backComponent__icon--after" width="15" height="13" viewBox="0 0 15 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.5 7.25C13.9142 7.25 14.25 6.91421 14.25 6.5C14.25 6.08579 13.9142 5.75 13.5 5.75L13.5 7.25ZM0.46967 5.96967C0.176777 6.26256 0.176777 6.73744 0.46967 7.03033L5.24264 11.8033C5.53553 12.0962 6.01041 12.0962 6.3033 11.8033C6.59619 11.5104 6.59619 11.0355 6.3033 10.7426L2.06066 6.5L6.3033 2.25736C6.59619 1.96447 6.59619 1.48959 6.3033 1.1967C6.01041 0.903805 5.53553 0.903805 5.24264 1.1967L0.46967 5.96967Z" fill="#202020" />
      </svg>
    </component>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import gsap from 'gsap';

defineProps({
  type: { type: String, default: 'link' },
  to: { type: String, default: '/' },
  label: { type: String, default: 'Back' },
});
defineEmits(['click']);

const backComponent = ref(null);
const anim = {
  in: () => {
    const root = backComponent.value;
    if (!root) return;
    gsap.to(root.querySelector('.backComponent__icon--after'), { duration: 0.3, x: 0 });
    gsap.to(root.querySelector('.backComponent p'), { duration: 0.3, x: -20 });
    gsap.to(root.querySelector('.backComponent__icon--before'), { duration: 0.3, x: -35 });
  },
  out: () => {
    const root = backComponent.value;
    if (!root) return;
    gsap.to(root.querySelector('.backComponent__icon--after'), { duration: 0.3, x: 30 });
    gsap.to(root.querySelector('.backComponent p'), { duration: 0.3, x: 0 });
    gsap.to(root.querySelector('.backComponent__icon--before'), { duration: 0.3, x: 0 });
  },
};
</script>
