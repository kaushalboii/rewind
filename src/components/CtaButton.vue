<template>
  <component
    :is="url ? (isExternal ? 'a' : 'router-link') : 'a'"
    :to="!isExternal && url ? url : undefined"
    :href="isExternal ? url : undefined"
    :target="target || '_self'"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    class="CtaComponent"
    @click="handleClick"
  >
    <div>
      <template v-if="icon === 'play'">
        <svg class="CtaComponent__icon--before" width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.25 6.56699C12.5833 6.75944 12.5833 7.24056 12.25 7.43301L1 13.9282C0.666667 14.1207 0.25 13.8801 0.25 13.4952V0.504809C0.25 0.119909 0.666667 -0.120653 1 0.0717969L12.25 6.56699Z" fill="#202020" />
        </svg>
        <p class="CtaComponent__p">{{ title }}</p>
        <svg class="CtaComponent__icon--after" width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.25 6.56699C12.5833 6.75944 12.5833 7.24056 12.25 7.43301L1 13.9282C0.666667 14.1207 0.25 13.8801 0.25 13.4952V0.504809C0.25 0.119909 0.666667 -0.120653 1 0.0717969L12.25 6.56699Z" fill="#202020" />
        </svg>
      </template>
      <template v-else>
        <p class="CtaComponent--noIcon">{{ title }}</p>
        <div class="CtaComponent--noIcon__overlay">
          <p class="CtaComponent--noIcon__overlay__p">{{ title }}</p>
        </div>
      </template>
    </div>
  </component>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: { type: String, default: '' },
  url: { type: String, default: '' },
  target: { type: String, default: '_self' },
  icon: { type: String, default: '' },
});

const emit = defineEmits(['click']);
const isExternal = computed(() => /^https?:\/\//.test(props.url) || props.target === '_blank');

const handleClick = (e) => {
  emit('click', e);
};
</script>
