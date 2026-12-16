<template>
  <div class="brandComponent" @click="goHome">
    <h2 class="brandComponent__title">KAUSHAL MARAN</h2>
  </div>
</template>

<script setup>
import { inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const mapActions = inject('mapActions');

const goHome = () => {
  if (route.path === '/') {
    mapActions?.centerView?.();
  } else {
    router.push('/');
  }
};
</script>
