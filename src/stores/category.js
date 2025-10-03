// src/stores/posts.js
import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";
import { useAuthStore } from "./auth";

export const usecategoryStore = defineStore("category", () => {
  const { token } = useAuthStore();
  const posts = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const formData = ref({
    title: '',
    body: '',
    category_id: '',
  });
  const categories = ref([]);
const auth = useAuthStore();
  const resetAll = ()=>{
    formData.value.title='',
      formData.value.description='',
      formData.value.category_id=null
  }
  const fetchCategories = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/categories`,{
          headers:{
            Authorization:`Bearer ${auth.token}`
          }
        }
      );
      categories.value=res.data.categories
      console.log("Category is",categories.value);

      return res;
    } catch (err) {
      error.value = err.message || "Failed to load posts.";
    } finally {
      loading.value = false;
    }
  };

  const createcategory = async () => {
    loading.value = true;
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/posts`,
        {
          title: formData.value.title,
          body: formData.value.body,
          category_id: formData.value.category_id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      console.log("The created post response is:", res);
      return res;
    } catch (err) {
      console.log(err);
    } finally {
      loading.value = false;
    }
  };


  const editCategory = async (id) => {
    loading.value = true;
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/posts/${id}`,
        {
          title: formData.value.title,
          body: formData.value.body,
          category_id: formData.value.category_id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      console.log("The edited post response is:", res);
      return res;
    } catch (err) {
      console.log(err);
    } finally {
      loading.value = false;
    }
  };

  return { posts, loading, error, fetchCategories, formData, createcategory,editCategory,resetAll,categories };
});
