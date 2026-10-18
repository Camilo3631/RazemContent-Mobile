<template>
   <div class="w-full flex flex-col bg-slate-800 text-white min-h-[600px]">
    <Navbar/>
    <main>
      <slot/>
    </main>
    <Footer/>
   </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>
