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
          title="Posts"
          :rows="rows"
          :columns="columns"
          row-key="name"
          dark
          color="amber"
        >
          <template v-slot:body-cell-image="props">
            <q-td :props="props">

              <q-img
                :src="props.row.image"
              />
            </q-td>
          </template>
          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <q-btn color="primary" dense icon="edit" @click="()=>{
                isEditMode=true
                editId=props.row.id
                showModal=true
                getPostDetails(props.row.id)
              }" />
              <q-btn v-if="userLoggedIn?.role ==='admin' || user?.id===props.row?.author_id  "
                color="negative"
                dense
                icon="delete"
                @click="handleDelete(props.row.id)"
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
            <q-input filled v-model="formData.title" label="Title" />
            <q-input filled v-model="formData.body" label="Body" />
            <q-select filled v-model="formData.category_id" :options="categoryOptions" label="Category"   emit-value
                      map-options />

            <!-- Image Uploader -->
            <q-uploader
              v-model="imageFiles"
              @added="onFileAdded"
              label="Upload Image"
              accept="image/*"
              :max-files="1"
            />


<!--            {{imageFiles}}-->
<!--            Path:{{imageFiles}}-->
<!--            <p class="overflow-hidden" v-if="uploadedImagePath">-->
<!--              Path: {{ uploadedImagePath }}-->
<!--            </p>-->
<!--            <a-->
<!--              :href="`http://localhost:8001/storage/${uploadedImagePath}`"-->
<!--              v-if="uploadedImagePath"-->
<!--              target="_blank"-->
<!--            >View Uploaded Image</a-->
<!--            >-->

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
<!--  <q-dialog v-model="showEditModal" persistent>-->
<!--    <q-card class="full-width full-height" style="max-width: 400px; max-height: 50vh;">-->
<!--      <q-card-section class="row justify-end">-->
<!--        <q-btn icon="close" size="sm" flat round dense @click="showEditModal = false" />-->
<!--      </q-card-section>-->
<!--      <q-card-section>-->
<!--        <q-form @submit.prevent="onSubmit" @reset="onReset" class="q-gutter-md">-->
<!--          <q-input filled v-model="postStore.formData.title" label="Title" />-->
<!--          <q-input filled v-model="postStore.formData.body" label="Body" />-->

<!--          &lt;!&ndash; Image Uploader &ndash;&gt;-->
<!--          <q-uploader-->
<!--            v-model="imageFiles"-->
<!--            label="Upload Image"-->
<!--            accept="image/*"-->
<!--            :max-files="1"-->
<!--            @added="onFileAdded"-->
<!--            @removed="onFileRemoved"-->
<!--          />-->


<!--          <p class="overflow-hidden">-->
<!--            Path-->
<!--          </p>-->

<!--          <p class="overflow-hidden" v-if="uploadedImagePath">-->
<!--            Path: {{ uploadedImagePath }}-->
<!--          </p>-->
<!--          <a-->
<!--            :href="`http://localhost:8001/storage/${uploadedImagePath}`"-->
<!--            v-if="uploadedImagePath"-->
<!--            target="_blank"-->
<!--          >View Uploaded Image</a-->
<!--          >-->

<!--          <div style="margin-top:60px;">-->
<!--            <q-btn label="Submit" type="submit" color="primary" />-->
<!--            <q-btn-->
<!--              label="Reset"-->
<!--              type="reset"-->
<!--              color="primary"-->
<!--              flat-->
<!--              @click="resetAll"-->
<!--              class="q-ml-sm"-->
<!--            />-->
<!--          </div>-->
<!--        </q-form>-->
<!--      </q-card-section>-->
<!--    </q-card>-->
<!--  </q-dialog>-->

</template>
<script setup>
import {ref, onMounted, computed,} from "vue";
import {usePostsStore} from "stores/post.js";
import {usecategoryStore} from "stores/category.js";
import {useAuthStore} from "stores/auth.js";

const category = usecategoryStore();
const auth = useAuthStore();

const {profileDetails} = useAuthStore();

const user=JSON.parse(localStorage.getItem('user'))
const permission = JSON.parse(localStorage.getItem('permissions'));

console.log("The permissions are:",permission);

const selectedFile = ref(null);



const categoryOptions = computed(() =>
  category.categories.map(cat => ({
    label: cat.name,
    value: cat.id
  }))
)
const userLoggedIn = computed(()=>auth.loggedInUser);
console.log("user:",userLoggedIn.value);

const showModal = ref(false);
const showEditModal = ref(false)
const rows = ref([]);

const {fetchPosts,editPost,resetAll,formData,createPost,deletePost,getPostDetails,imageFiles} = usePostsStore();
const uploadedImagePath = ref("");
const isEditMode=ref(false)
const editId=ref(null)

const fetchBlogs = () => {
  fetchPosts().then((res)=>{
    const response = res.data
    rows.value = response;
  })
};


onMounted(() => {
  category.fetchCategories();
  auth.profileDetails();
  fetchBlogs();
  profileDetails()
})

const onFileAdded = (files) => {
  selectedFile.value = files[0];
  console.log("The dfile is:",selectedFile.value);
  if (selectedFile.value) {
    formData.image=selectedFile.value;
  }
  imageFiles.value=files[0]

};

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
    name: "title",
    align: "center",
    label: "TITLE",
    field: "title",
    sortable: true,
  },
  {
    name: "body",
    align: "center",
    label: "BODY",
    field: "body",
    sortable: true,
  },
  {
    name: "image",
    align: "center",
    label: "IMAGE",
    field: "image",
    sortable: false,
  },
  {
    name: "actions",
    align: "center",
    label: "ACTIONS",
    field: "actions",
    sortable: false,
  },
]);


const onSubmit = async () => {
  if(editId.value && isEditMode.value){
    alert("The edit id received",editId.value)
    try{
      const res = await editPost(editId.value);
      if (res?.data) {
        // $q.notify({ type: 'positive', message: 'Post created successfully!' });
        showModal.value = false;
        uploadedImagePath.value = '';
        imageFiles.value = [];
        resetAll();
        fetchPosts().then(res => {
          rows.value = res.data;
        });
      }
      console.log("the res is :",res);
    }
    catch(err)
    {
      console.log(err)
    }
  }
  else {
    try {
      const res = await createPost();
      if (res?.data) {
        // $q.notify({ type: 'positive', message: 'Post created successfully!' });
        showModal.value = false;
        uploadedImagePath.value = '';
        imageFiles.value = [];
        resetAll();
        fetchPosts().then(res => {
          rows.value = res.data;
        });
      }
    } catch (err) {
      console.log(err);
      // $q.notify({ type: 'negative', message: 'Failed to create post' });
    }
  }
};

// const onFileAdded = async (files) => {
//   const imageFile = files[0]; // Since you're allowing only one file
//
//   try {
//     const formData = new FormData();
//     formData.append("image", imageFile);
//
//     const res = await fetch("http://localhost:8000/api/blogs/image-upload", {
//       method: "POST",
//       body: formData,
//     });
//
//     if (!res.ok) {
//       console.log("Image couldn't be uploaded!!!");
//     }
//     const responseData = await res.json();
//     uploadedImagePath.value = responseData.image_path;
//
//     console.log(uploadedImagePath.value);
//   } catch (error) {
//     console.log(error);
//   }
// };

const handleEdit = (id)=>{
  showModal.value = true
  editPost(id).then((res)=>{
    return res;
  })
}

const onFileRemoved = () => {
  uploadedImagePath.value = "";
  imageFiles.value = [];
};

const handleDelete = async (id) => {
  console.log("The id is", id);
  await deletePost(id);
  fetchPosts().then(()=>{});
};

</script>
