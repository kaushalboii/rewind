<template>
  <footer class="footer">
    <h2 class="footer__title">KAUSHAL MARAN</h2>
    <ul class="footer__linkList">
      <li v-for="i in 4" :key="i">
        <router-link :to="$t(`nav.navLinks[${i - 1}].link`)">
          <span v-html="$t(`nav.navLinks[${i - 1}].label`)" />
        </router-link>
      </li>
    </ul>
  </footer>
</template>
