<template>
  <div v-if="post" class="post-detail p-4 max-w-3xl mx-auto">
    <h1 class="text-3xl font-bold mb-4">{{ post.title }}</h1>
    <p class="text-gray-600 mb-2">Category: <strong>{{ post.category_name }}</strong></p>
    <p class="mb-6" >{{post.body}}</p>
    <p class="mb-6" >Author: <span>{{post.author_name}}</span></p>


    <div v-if="post.images && post.images.length" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <img
        v-for="(img, index) in post.images"
        :key="index"
        :src="img"
        :alt="`Image ${index + 1}`"
        class="w-full rounded shadow"
      />
    </div>
  </div>
  <div v-else class="text-center text-gray-500 mt-20">
    Loading post...
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import {usePostsStore} from "stores/post.js";

const { getPostDetails } = usePostsStore();
const route = useRoute();
const post = ref(null);

onMounted(async () => {
  const postId = route.params.id;
  console.log("The route is:",postId)
 getPostDetails(route.params.id).then((res)=>{
   console.log("THe response is:",res.data);
   post.value=res.data
 })
});
</script>

<style scoped>
.post-detail img {
  object-fit: cover;
}
</style>
