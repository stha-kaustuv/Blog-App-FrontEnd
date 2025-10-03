<template>
  <div class="sidebar ">
    <div>
      <router-link to="/">
        <q-list
          class="row no-wrap q-px-sm q-py-xs  cursor-pointer items-center custom-color"
        >
          <q-icon name="grid_view" size="30px"></q-icon>
          <q-item class="col items-center">Dashboard</q-item>
        </q-list>
      </router-link>

      <router-link v-if="loggedInUser.role==='admin'" to="/category">
        <q-list
          class="row no-wrap q-px-sm q-py-xs cursor-pointer items-center custom-color"
        >
          <q-icon name="article" size="30px"></q-icon>
          <q-item class="col items-center">Category</q-item>
        </q-list>
      </router-link>
    </div>
    <div class="absolute w-full">
      <q-list
        class="row no-wrap q-px-sm q-py-xs cursor-pointer items-center custom-color"
      >
        <q-icon name="account_circle" size="30px"></q-icon>
        <q-item class="col items-center">Profile</q-item>
      </q-list>
      <q-list
        class="row no-wrap q-px-sm q-py-xs cursor-pointer items-center custom-color"
      >
        <q-icon name="settings" size="30px"></q-icon>
        <q-item class="col items-center">Setting</q-item>
      </q-list>
      <q-separator color="red" />
      <q-list
        class="row no-wrap q-px-sm q-py-xs cursor-pointer items-center custom-color"
      >
        <q-icon name="logout" size="30px"></q-icon>
        <q-item clickable @click="logout()" class="col items-center">Logout</q-item>
      </q-list>
    </div>
  </div>
</template>
<script setup>
import {useAuthStore} from "stores/auth.js";
import {onMounted} from "vue";
const {loggedInUser,logout,profileDetails} = useAuthStore();

console.log("The logged in user is:",loggedInUser);
onMounted(()=>{
  profileDetails();
})

</script>
