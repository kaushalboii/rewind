<template>
  <div class="giftModal" data-lenis-prevent>
    <div class="giftModal__scrollView">
      <BackButton class="giftModal__close" to="/trails" :label="$t('cta.back')" type="link" />
      <div class="giftModal__top">
        <h4 class="giftModal__top__title">{{ $t('giftModal.title') }}</h4>
        <div class="giftModal__top__subtitle">
          <p>{{ $t('giftModal.subtitle[0]') }}</p>
          <p>{{ $t('giftModal.subtitle[1]') }}</p>
        </div>
        <img :src="'./assets/images/textures/gift-image.svg'" alt="" />
      </div>
      <div class="giftModal__bottom">
        <p v-for="(line, idx) in $tm('giftModal.text')" :key="idx" class="giftModal__bottom__text" v-html="line" />
        <div class="giftModal__bottom__label">
          <p>{{ $t('giftModal.label') }}</p>
        </div>
        <div class="giftModal__bottom__text">{{ $t('giftModal.subLabel') }}</div>
        <SimpleCta class="giftModal__bottom__cta" :title="$t('giftModal.cta')" url="/" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import BackButton from './BackButton.vue';
import SimpleCta from './SimpleCta.vue';
import { sm } from '../utils/soundManager';

onMounted(() => {
  sm.stopSound('ambiance');
  sm.playSound('gift');
});
</script>
