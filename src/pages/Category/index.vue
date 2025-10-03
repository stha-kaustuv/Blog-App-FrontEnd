<template>
  <q-page>
    <div>
      <div class="flex justify-end">
        <q-btn
          class="bg-dark text-white q-mr-lg"
          dense
          bordered
          label="Create"
          @click="showModal=true"
        ></q-btn>
      </div>
      <div class="q-pa-md q-mt-xl col">
        <q-table
          flat
          bordered
          title="Categories"
          :rows="rows"
          :columns="columns"
          row-key="name"
          dark
          color="amber"
        >
          <template v-slot:body-cell-image="props">
            <q-td :props="props">

              <q-img
                :src="`http://127.0.0.1:8000/storage/${props.row.image}`"
              />
            </q-td>
          </template>
          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
<!--              <q-btn color="primary" dense icon="edit" @click="handleEdit(props.row.id)" />-->
              <q-btn
                color="negative"
                dense
                icon="delete"
                @click="deleteCategory(props.row.id)"
                class="q-ml-sm"
              />
            </q-td>
          </template>
        </q-table>
      </div>
    </div>
  </q-page>
  <q-dialog v-model="showModal" persistent>
    <q-card class="full-width full-height" style="max-width: 400px; max-height: 50vh;">
      <q-card-section class="row justify-end">
        <q-btn icon="close" size="sm" flat round dense @click="showModal = false" />
      </q-card-section>
      <q-card-section>
        <q-form @submit.prevent="onSubmit" @reset="resetAll" class="q-gutter-md">
          <q-input filled v-model="categoryStore.formData.name" label="Name" />
          <q-input filled v-model="categoryStore.formData.slug" label="Slug" />

          <div style="margin-top:60px;">
            <q-btn label="Submit" type="submit" color="primary" />
            <q-btn
              label="Reset"
              type="reset"
              @click="resetAll"
              color="primary"
              flat
              class="q-ml-sm"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
  <q-dialog v-model="showEditModal" persistent>
    <q-card class="full-width full-height" style="max-width: 400px; max-height: 50vh;">
      <q-card-section class="row justify-end">
        <q-btn icon="close" size="sm" flat round dense @click="showEditModal = false" />
      </q-card-section>
      <q-card-section>
        <q-form @submit.prevent="onSubmit" @reset="onReset" class="q-gutter-md">
          <q-input filled v-model="categoryStore.formData.name" label="Name" />
          <q-input filled v-model="categoryStore.formData.slug" label="Slug" />

          <div style="margin-top:60px;">
            <q-btn label="Submit" type="submit" color="primary" />
            <q-btn
              label="Reset"
              type="reset"
              color="primary"
              flat
              @click="resetAll"
              class="q-ml-sm"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>

</template>
<script setup>
import { ref, onMounted } from "vue";
import {usecategoryStore} from "stores/category.js";


// Define table columns
const columns = ref([
  {
    name: "id",
    required: true,
    label: "ID",
    align: "left",
    field: "id",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "NAME",
    field: "name",
    sortable: true,
  },
  {
    name: "slug",
    align: "center",
    label: "SLUG",
    field: "slug",
    sortable: true,
  },
  // {
  //   name: "image",
  //   align: "center",
  //   label: "IMAGE",
  //   field: "image",
  //   sortable: false,
  // },
  {
    name: "actions",
    align: "center",
    label: "ACTIONS",
    field: "actions",
    sortable: false,
  },
]);

const showModal = ref(false);
const showEditModal = ref(false)

// Initialize rows
const rows = ref([]);

//api bata data fetch garne function
const {fetchCategories} = usecategoryStore();

const categoryStore = usecategoryStore();

onMounted(() => {
  fetchCategories().then((res)=>{
    console.log("The data is:",res.data.categories)
    rows.value=res.data.categories
  });
});


// const handleEdit = (id)=>{
//   showModal.value = true
//   editPost(id).then((res)=>{
//     return res;
//   })
// }
// Handle form reset
</script>
