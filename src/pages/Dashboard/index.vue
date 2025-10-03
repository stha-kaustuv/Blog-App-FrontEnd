<template>
  <div class="w-full">
    <div
      class="w-full h-[8vh] bg-blue-800 flex justify-center itmes-center pt-6"
    >
      <p class="text-white text-lg font-bold mt-4">Blog Management System</p>
    </div>
    <div class="max-w-[1600px]" style="margin: auto; margin-top: 30px">
      <q-spinner v-if="loading" />
      <div class="flex gap-3" v-else>
        <q-card v-for="post in posts" :key="post.id" class="my-card">
          <q-card-section>
            <div class="text-h6">{{ post.title }}</div>
            <div class="text-subtitle2">by {{ post.author_name }}</div>
          </q-card-section>

          <q-card-section class="q-pt-none">
            {{ post.body }}
          </q-card-section>
        </q-card>
        <q-btn
          @click="loadPosts"
          style="width: 60px; height: 20px"
          icon="refresh"
          color="black"
          class="bg-blue"
        />
      </div>
    </div>

    <!-- <q-list v-else>
      <q-item v-for="post in posts" :key="post.id" clickable>
        <q-item-section>
          <q-item-label>{{ post.title }}</q-item-label>
          <q-item-label caption>{{ post.author_name }}</q-item-label>
          <q-item-label caption>{{ post.body }}</q-item-label>
          <q-item-label caption>{{
            new Date(post.created_at).toLocaleDateString()
          }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list> -->

    <div v-if="error" class="text-negative q-mt-md">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { usePostsStore } from "src/stores/post";

const postsStore = usePostsStore();
const { loading, error, fetchPosts } = postsStore;

const loadPosts = async () => {
  await fetchPosts();
};
const posts = ref();

onMounted(() => {
  fetchPosts().then((res) => {
    console.log("Fetched posts:", res);
    posts.value = res.data;
  });
});
</script>
<style lang="sass" scoped>
.my-card
  width: 100%
  max-width: 250px
</style>
