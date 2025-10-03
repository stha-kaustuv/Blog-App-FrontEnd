<template>
  <div >
    <q-header  class= "bg-dark text-white">
      <q-toolbar class="q-px-xl q-mx-xl">
        <q-toolbar-title>
          <router-link to="/">
            <q-btn
            icon="home"
            align="center"
            size="md"
            class="row q-items-center"
            >
              <span class="text-white q-ml-sm q-mt-xs">Home</span>

            </q-btn>
          </router-link>
        </q-toolbar-title>
        <router-link to="/post">
          <q-btn
          label="Post"
          size="md"
          class="q-mr-sm"
          />
        </router-link>
        <div>
          <q-avatar class="q-mr-lg cursor-pointer">
            <q-btn flat round dense @click="menu = !menu">
              <img src="https://cdn.quasar.dev/img/avatar.png" />
            </q-btn>
            <q-menu v-model="menu" anchor="bottom right" self="top right">
              <q-list style="min-width: 100px">
                <q-item clickable v-close-popup @click="logout">
                  <q-item-section>Logout</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-avatar>
        </div>
      </q-toolbar>
    </q-header>
  </div>
</template>

<script setup>
import {useAuthStore} from "stores/auth.js";

const {logout} = useAuthStore();
</script>
