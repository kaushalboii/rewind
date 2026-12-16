<template>
  <div ref="stepEl" class="tutorial__step" :class="position === 'top' ? 'tutorial__step--column' : 'tutorial__step--row'">
    <div class="tutorial__step__backLayer" />
    <div class="tutorial__step__id">
      <LottiePlayer
        v-if="lottieNumber"
        ref="rLottieNumber"
        :animation-data="lottieNumber"
        :loop="false"
        :auto-play="false"
        :height="65"
        :speed="2"
        :width="65"
      />
    </div>
    <p class="tutorial__step__label" v-html="label" />
    <LottiePlayer
      v-if="lottieIcon"
      ref="rLottieIcon"
      class="tutorial__step__icon"
      :animation-data="lottieIcon"
      :loop="false"
      :auto-play="false"
      :height="150"
      :width="150"
    />
    <div v-if="icon === 'grabber'" class="tutorial__step__icon tutorial__step__icon--grabber">
      <svg width="38" height="46" viewBox="0 0 38 46" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.243 0C11.6545 0 9.43051 2.0026 9.43051 4.56254V23.2292C8.74565 22.4531 7.95658 21.5261 7.30551 20.9167C6.63105 20.2865 5.93311 19.7448 5.09718 19.4167C4.26125 19.0885 3.27685 19.0443 2.34718 19.3333C1.22998 19.6797 0.539914 20.5833 0.201314 21.6041C-0.137286 22.6249 -0.0851464 23.8932 0.638814 24.9583C2.97215 28.3957 5.49821 33.4663 8.65948 37.7503C11.8207 42.0343 15.7921 45.7089 21.0761 45.7089H23.972C31.3053 45.7089 37.326 40.0761 37.326 32.7089V18.5423C37.326 16.1438 35.6255 13.9589 33.2635 13.9589C32.5317 13.9589 31.8807 14.222 31.3051 14.5839C30.5994 13.1438 29.2505 12.0839 27.5759 12.0839C26.7244 12.0839 25.9613 12.4042 25.3051 12.8547C24.4796 11.4355 22.9353 10.4589 21.1593 10.4589C20.3832 10.4589 19.6931 10.6802 19.0343 11.0005V4.56307C19.0343 2.0032 16.8311 0.000534058 14.2426 0.000534058L14.243 0ZM14.243 2.66667C15.4956 2.66667 16.368 3.53387 16.368 4.56254V21.1039C16.3628 21.4606 16.5009 21.8044 16.7509 22.0596C17.0035 22.3122 17.3446 22.4554 17.7014 22.4554C18.0582 22.4554 18.3993 22.3122 18.6519 22.0596C18.9019 21.8044 19.0399 21.4606 19.0347 21.1039V14.9164C19.0426 14.8826 19.0504 14.8461 19.0556 14.8122C19.1623 13.8956 19.993 13.1248 21.1597 13.1248C22.4097 13.1248 23.2847 13.9842 23.2847 15.0206L23.3055 21.4165C23.3003 21.7733 23.4384 22.117 23.6884 22.3722C23.941 22.6248 24.2821 22.7681 24.6389 22.7681C24.9957 22.7681 25.3368 22.6248 25.5894 22.3722C25.8394 22.117 25.9774 21.7733 25.9722 21.4165L25.9514 16.4582V16.4373C25.9774 16.3774 25.9983 16.3149 26.0139 16.2498C26.1858 15.328 26.8394 14.7498 27.5764 14.7498C28.4202 14.7498 29.1806 15.5233 29.1806 16.6665V21.4998C29.1754 21.8566 29.3134 22.2004 29.5634 22.4556C29.816 22.7082 30.1571 22.8514 30.5139 22.8514C30.8707 22.8514 31.2118 22.7082 31.4644 22.4556C31.7144 22.2004 31.8525 21.8566 31.8473 21.4998V18.3124C31.8655 18.2577 31.8785 18.203 31.8889 18.1457C32.04 17.1665 32.6702 16.6249 33.2639 16.6249C33.9332 16.6249 34.6598 17.3514 34.6598 18.5416V32.7082C34.6598 38.6431 29.9671 43.0416 23.9725 43.0416H21.0766C17.0349 43.0416 13.7666 40.1796 10.8059 36.1669C7.84526 32.1542 5.35539 27.1562 2.84726 23.4589C2.63111 23.1386 2.61028 22.7792 2.72226 22.4381C2.83424 22.0944 3.09987 21.8886 3.13893 21.8756C3.54257 21.7506 3.78737 21.7792 4.13893 21.9173C4.49049 22.0553 4.94879 22.3678 5.49306 22.8756C6.57899 23.8938 7.94099 25.61 9.80559 27.5423C10.1832 27.9303 10.7561 28.0553 11.2587 27.8522C11.7613 27.6516 12.0921 27.1673 12.0973 26.6256V4.56296C12.0973 3.5343 12.9904 2.66667 14.243 2.66667Z" fill="#FF5C35" />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import LottiePlayer from './LottiePlayer.vue';

const props = defineProps({
  lottieNumber: { type: Object, default: null },
  position: { type: String, default: 'left' },
  label: { type: String, default: 'Click me!' },
  icon: { type: String, default: null },
  lottieIcon: { type: Object, default: null },
  target: { type: String, default: null },
  action: { type: Function, default: null },
});

const router = useRouter();
const rLottieNumber = ref(null);
const rLottieIcon = ref(null);
const stepEl = ref(null);

const cloneTarget = (el) => {
  const rect = el.getBoundingClientRect();
  const cloned = el.cloneNode(true);
  const holder = document.createElement('div');
  holder.style.position = 'absolute';
  holder.style.top = `${rect.top}px`;
  holder.style.left = `${rect.left}px`;
  cloned.style.opacity = '0';
  cloned.classList.add('tutorial__step__target');

  let cls = Array.from(cloned.classList).find((c) => c.includes('customIcon--') && c !== 'customIcon--fav' && c !== 'customIcon--basic');
  if (cls) {
    const uid = cls.replace('customIcon--', '');
    cloned.addEventListener('click', (ev) => {
      ev.stopPropagation();
      router.push(`/locations/${uid}`);
    });
  }
  holder.appendChild(cloned);
  document.querySelector('.tutorial__inner')?.appendChild(holder);

  if (props.action) {
    const anchor = holder.querySelector('a');
    if (anchor) anchor.href = 'javascript:void(0)';
    cloned.addEventListener('click', props.action);
  }
};

onMounted(() => {
  if (!stepEl.value) return;
  const mobile = window.innerWidth < 830;
  if (!props.target) {
    stepEl.value.style.top = mobile ? '2vh' : '5vh';
    stepEl.value.style.left = '50%';
    stepEl.value.style.transform = 'translateX(-50%)';
  } else {
    const targetEl = document.querySelector(props.target);
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    cloneTarget(targetEl);
    const offset = mobile ? 80 : 150;
    stepEl.value.style.top = `${rect.top - offset}px`;
    stepEl.value.style.left = `${rect.left + rect.width / 2 - 10}px`;
  }
});

defineExpose({ stepEl, rLottieNumber, rLottieIcon });
</script>
