<template>
  <div class="list row">
    <div class="col-md-8">
      <div class="input-group mb-3">
        <input type="text" class="form-control" placeholder="Search by title" v-model="title" />
        <div class="input-group-append">
          <button class="btn btn-outline-secondary" type="button" @click="searchTitle">
            Search
          </button>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <h4>Tutorials List</h4>
      <ul class="list-group">
        <li
          class="list-group-item"
          :class="{ active: index == currentIndex }"
          v-for="(tutorial, index) in tutorials"
          :key="index"
          @click="setActiveTutorial(tutorial, index)"
        >
          {{ tutorial.title }}
        </li>
      </ul>

      <button class="m-3 btn btn-sm btn-danger" @click="removeAllTutorials">Remove All</button>
    </div>
    <div class="col-md-6">
      <div v-if="currentTutorial.id">
        <h4>Tutorial</h4>
        <div>
          <label><strong>Title:</strong></label> {{ currentTutorial.title }}
        </div>
        <div>
          <label><strong>Description:</strong></label>
          {{ currentTutorial.description }}
        </div>
        <div>
          <label><strong>Status:</strong></label>
          {{ currentTutorial.published ? 'Published' : 'Pending' }}
        </div>

        <router-link :to="'/tutorials/' + currentTutorial.id" class="badge badge-warning"
          >Edit</router-link
        >
      </div>
      <div v-else>
        <br />
        <p>Please click on a Tutorial...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const title = ref('')
const tutorials = ref([
  // Example data, replace with your actual data or fetch from API
  { id: 1, title: 'Tutorial 1', description: 'Description 1', published: true },
  { id: 2, title: 'Tutorial 2', description: 'Description 2', published: false },
])
const currentTutorial = ref<{
  id: number | null
  title: string
  description: string
  published: boolean
}>({
  id: null,
  title: '',
  description: '',
  published: false,
})
const currentIndex = ref(-1)

// Add the searchTitle method
function searchTitle() {
  const filtered = tutorials.value.filter((tutorial) =>
    tutorial.title.toLowerCase().includes(title.value.toLowerCase()),
  )
  tutorials.value = filtered
  currentTutorial.value = { id: null, title: '', description: '', published: false }
  currentIndex.value = -console.log('Searching for:', title.value)
}

// Add the setActiveTutorial method
function setActiveTutorial(
  tutorial: { id: number; title: string; description: string; published: boolean },
  index: number,
) {
  currentTutorial.value = { ...tutorial }
  currentIndex.value = index
}

// Add the removeAllTutorials method
function removeAllTutorials() {
  tutorials.value = []
  currentTutorial.value = {
    id: null,
    title: '',
    description: '',
    published: false,
  }
  currentIndex.value = -1
}
</script>

<style scoped>
.list-group-item {
  cursor: pointer;
}
</style>
