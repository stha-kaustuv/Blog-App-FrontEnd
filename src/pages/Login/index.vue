<template>
  <div class="flex items-center justify-center min-h-screen bg-image">
    <q-card class="q-pa-lg" style="width: 400px; max-width: 90vw">
      <q-card-section>
        <div class="text-h5 text-center">Login</div>
      </q-card-section>

      <!-- Google Sign-In Section -->
      <q-card-section class="text-center">
        <div class="text-subtitle2 q-mb-md">Sign in with Google</div>
        <div id="googleButton"></div>
      </q-card-section>

      <q-separator class="q-my-md" />

      <q-card-section class="text-center">
        <div class="text-subtitle2">Or sign in with email</div>
      </q-card-section>

      <!-- Email/Password Form -->
      <q-form @submit.prevent="handleLogin" class="q-gutter-md">
        <q-input
          filled
          v-model="form.email"
          label="Email"
          type="email"
          :rules="[
            val => !!val || 'Email is required',
            val => /.+@.+\..+/.test(val) || 'Email must be valid'
          ]"
        />

        <q-input
          filled
          v-model="form.password"
          label="Password"
          type="password"
          :rules="[val => !!val || 'Password is required']"
        />

        <q-btn
          :loading="loading"
          label="Login"
          type="submit"
          color="primary"
          class="full-width"
        />
      </q-form>

      <q-card-section class="q-pt-none text-center">
        <q-btn flat label="Forgot password?" size="sm" class="q-mt-sm" />
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from 'src/stores/auth';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

const router = useRouter();
const $q = useQuasar();
const { login, form, loading } = useAuthStore();
const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

// Email/Password login
const handleLogin = async () => {
  try {
    const res = await login(form);
    if (res.data.data.token) {
      $q.notify({ color: 'positive', message: 'Login successful!', icon: 'check' });
      router.push('/');
    } else {
      $q.notify({ color: 'negative', message: 'Login failed. Try again.', icon: 'error' });
    }
  } catch (error) {
    $q.notify({ color: 'negative', message: 'Login failed. Check credentials.', icon: 'error' });
  }
};


// Google Sign-In callback
const handleGoogleResponse = async (response) => {
  console.log('Google credential response:', response.credential);
  const idToken = response.credential;

  try {
    // send idToken to your backend
    const res = await login({ provider: 'google', token: idToken });

    if (res?.data?.data?.token) {
      $q.notify({ color: 'positive', message: 'Google login successful!', icon: 'check' });
      router.push('/');
    } else {
      $q.notify({ color: 'negative', message: 'Google login failed.', icon: 'error' });
    }
  } catch (err) {
    console.error('Google login error:', err);
    $q.notify({ color: 'negative', message: 'Google login failed. Check console.', icon: 'error' });
  }
};


// Load Google Identity Services script
const loadGoogleScript = () => {
  return new Promise((resolve, reject) => {
    if (document.getElementById('google-identity-script')) return resolve();
    const script = document.createElement('script');
    script.id = 'google-identity-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

onMounted(async () => {
  // Load Google Identity Services script
  await loadGoogleScript();

  // Make callback global
  window.handleGoogleResponse = handleGoogleResponse;

  // Wait until div exists and google.accounts is ready
  const waitForGoogle = () =>
    new Promise((resolve) => {
      const interval = setInterval(() => {
        if (
          document.getElementById('googleButton') &&
          window.google &&
          window.google.accounts &&
          window.google.accounts.id
        ) {
          clearInterval(interval);
          resolve();
        }
      }, 100);
    });

  await waitForGoogle();

  // Initialize and render button
  window.google.accounts.id.initialize({
    client_id: googleClientId,
    callback: handleGoogleResponse,
    auto_select: false, // disable auto FedCM
  });

  window.google.accounts.id.renderButton(
    document.getElementById('googleButton'),
    {
      theme: 'outline',
      size: 'large',
      type: 'standard',
      text: 'sign_in_with',
      shape: 'rectangular',
      logo_alignment: 'left',
    }
  );

  // Optional auto prompt
  window.google.accounts.id.prompt();
});

</script>

<style scoped>
.bg-image {
  background-image: url('/src/assets/login.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
