import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";
import { useAuthStore } from "./auth";

export const usePostsStore = defineStore("posts", () => {
  const { token } = useAuthStore();
  const posts = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const formData = ref({
    title: '',
    body: '',
    category_id: null,
    image:null
  });

  // Add reactive variable for image files
  // const imageFiles = ref([]);

  const resetAll = () => {
    formData.value = { title: '', body: '', category_id: null, image:null };
    // imageFiles.value = [];
  }

  const fetchPosts = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/public/posts`);
      return res;
    } catch (err) {
      error.value = err.message || "Failed to load posts.";
    } finally {
      loading.value = false;
    }
  };

  const getPostDetails = (id) => {
    return axios.get(`${import.meta.env.VITE_API_URL}/public/posts/${id}`)
      .then(res => {
        formData.value.title = res.data?.title;
        formData.value.body = res.data?.body;
        formData.value.category_id = res.data?.category_id;
        return res;
      });
  };

  // ---------------- Updated createPost ----------------
  const createPost = async () => {
    loading.value = true;
    try {
      const form = new FormData();
      form.append("title", formData.value.title);
      form.append("body", formData.value.body);
      form.append("category_id", formData.value.category_id);
      if (formData.value.image) {
        form.append("image", formData.value.image);
      }
      // form.append("image", imageFiles.value);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/posts`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res;
    } catch (err) {
      console.log("Create post error:", err);
    } finally {
      loading.value = false;
    }
  };


  // ---------------- Updated editPost ----------------
  const editPost = async (id) => {
    loading.value = true;
    try {
      const form = new FormData();
      form.append("title", formData.value.title);
      form.append("body", formData.value.body);
      form.append("category_id", formData.value.category_id);
      if (formData.value.image) {
        form.append("image", formData.value.image);
      }

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/posts/${id}?_method=PUT`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return res;
    } catch (err) {
      console.log("Edit post error:", err);
    } finally {
      loading.value = false;
    }
  };

  const deletePost = async (id) => {
    try {
      const res = await axios.delete(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (err) {
      console.error("Delete error", err.response || err);
    }
  };

  return {
    posts,
    loading,
    error,
    fetchPosts,
    formData,
    // imageFiles,        // new reactive variable
    createPost,
    editPost,
    resetAll,
    deletePost,
    getPostDetails
  };
});
