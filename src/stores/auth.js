import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";


export const useAuthStore = defineStore("auth", () => {
  const loading = ref(false);
  const userLoading = ref(true);
  const form = ref({});
  const data = ref([]);
  const token = ref('');
  const isLoggedIn = ref(false);
  const savedToken = localStorage.getItem("access_token");
  const loggedInUser = ref();
  if (savedToken) {
    token.value = savedToken;
    isLoggedIn.value = true;
  }
  const register = (payload) => {
    loading.value = true;
    axios
      .post(`${import.meta.env.VITE_API_URL}/register`, payload)
      .then((res) => {
        data.value = res.data.data;
      })
      .finally(() => {
        loading.value = false;
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const login = (payload) => {
    loading.value = true;
    return axios
      .post(`${import.meta.env.VITE_API_URL}/login`, payload)
      .then((res) => {
        data.value = res.data;
        isLoggedIn.value=true;
         token.value = data.value?.token;
        if (token.value) {
          localStorage.setItem("access_token", token.value);
          localStorage.setItem("user", JSON.stringify(res.data.user));
          localStorage.setItem("permissions", JSON.stringify(res.data.permissions));
          console.log(res.data.user)
        }
        return res;
      })
      .finally(() => {
        loading.value = false;
        window.location.href = "/"
      });
  };

  const logout = () => {
    axios.post(`${import.meta.env.VITE_API_URL}/logout`,{},{
      headers:{
        Authorization:`Bearer ${token.value}`
      }
    }).then((res)=>{
          console.log("Logout response",res);
          token.value = '';
          isLoggedIn.value = false;
          localStorage.removeItem("access_token");
          localStorage.removeItem("user");
    }).finally(()=>{
      window.location.reload();
    })
  };

  const profileDetails = ()=>{
    axios.get(`${import.meta.env.VITE_API_URL}/user`,
      {
        headers:{
          Authorization: `Bearer ${token.value}`
        }
      }).then((res)=>{
        loggedInUser.value=res.data
    })
  }

  return {
    loading,
    userLoading,
    login,
    form,
    register,
    logout,
    token,
    loggedInUser,
    isLoggedIn,
    profileDetails
  };
});
