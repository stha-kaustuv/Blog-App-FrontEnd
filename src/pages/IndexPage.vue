<template>
  <q-page class="q-px-xl q-py-lg bg-accent">
    <div class="row justify-end q-mb-xl">
      <q-input
        class="search q-mr-xl"
        rounded
        outlined
        dense
        stack-label
        standout="bg-white text-black"
        v-model="text"
        placeholder="Search..."
      >
        <template v-slot:append>
          <q-icon name="search" size="25px" class="cursor-pointer" />
        </template>
      </q-input>
    </div>
    <div v-if="cards" class="q-mx-xl">
      <div class="row q-mx-auto">
        <div
          v-for="(card, index) in cards"
          :key="index"
          class="col-xs-12 col-sm-6 col-md-3"
        >
          <ReusableCard
            :image="card.image"
            :title="card.title"
            :description="card.body"
            :id="card.id"
            :author="card.author_name"
            class="q-mb-xl"
          />
        </div>
      </div>
    </div>
    <div v-else class="q-mx-xl q-my-3xl flex items-center justify-center" style="height: 300px;">
      <div class="font-semibold text-xl text-white text-center">
        Currently there are no blogs available
      </div>
    </div>

  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import ReusableCard from "src/components/ReusableCard.vue";
import {usePostsStore} from "stores/post.js";
import {useAuthStore} from "stores/auth.js";

// Reactive variable card ko data store garna define gareko
const cards = ref([]);

const {fetchPosts} = usePostsStore()
const {profileDetails} = useAuthStore();


//Reactive variable search text ko lagi
const text = ref("");

const fetchBlogs = () => {
  fetchPosts().then((res)=>{
    const response = res.data
    cards.value = response;
  })
};

// Blog ko data local storage bata fetch garxa component mount huda
onMounted(() => {
  fetchBlogs();
  profileDetails();
});


</script>

<style scoped></style>
