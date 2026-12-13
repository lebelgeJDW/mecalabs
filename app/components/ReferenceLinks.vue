<template>
  <ul v-if="links.length">
    <li v-for="link in links" :key="link.href">
      <a :href="link.href" target="_blank" rel="noopener noreferrer"
        ><span>{{ link.kind }}</span
        >{{ link.caption }}<ExternalLink
      /></a>
    </li>
  </ul>
</template>
<script setup lang="ts">
import { ExternalLink } from '@lucide/vue'
import type { Reference } from '../domain/engines'
defineProps<{ links: Reference['links'] }>()
</script>
<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin: 13px 0 0;
  font-size: 12.5px;
}
li {
  margin: 6px 0;
}
li a {
  color: #e2e6ee;
  text-decoration: none;
}
li a:hover {
  text-decoration: underline;
}
span {
  margin-right: 7px;
  color: var(--accent);
}
svg {
  width: 12px;
  height: 12px;
  margin-left: 5px;
  vertical-align: middle;
}
</style>
