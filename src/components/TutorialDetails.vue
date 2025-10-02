<template>
  <div v-if="currentTutorial.id" class="edit-form">
    <h4>Tutorial</h4>
    <form>
      <div class="form-group">
        <label for="title">Title</label>
        <input type="text" class="form-control" id="title" v-model="currentTutorial.title" />
      </div>
      <div class="form-group">
        <label for="description">Description</label>
        <input
          type="text"
          class="form-control"
          id="description"
          v-model="currentTutorial.description"
        />
      </div>

      <div class="form-group">
        <label><strong>Status:</strong></label>
        {{ currentTutorial.published ? 'Published' : 'Pending' }}
      </div>
    </form>

    <button
      class="badge badge-primary mr-2"
      v-if="currentTutorial.published"
      @click="updatePublished(false)"
    >
      UnPublish
    </button>
    <button v-else class="badge badge-primary mr-2" @click="updatePublished(true)">Publish</button>

    <button class="badge badge-danger mr-2" @click="deleteTutorial">Delete</button>

    <button type="submit" class="badge badge-success" @click="updateTutorial">Update</button>
    <p>{{ message }}</p>
  </div>

  <div v-else>
    <br />
    <p>Please click on a Tutorial...</p>
  </div>
</template>

<script lang="ts">
import TutorialDataService from '@/services/TutorialDataService'
import type { AxiosResponse } from 'axios'
export default {
  data() {
    return {
      currentTutorial: {
        id: null,
        title: '',
        description: '',
        published: false,
      },
      message: '',
    }
  },
  methods: {
    getTutorial(id: number) {
      TutorialDataService.get(id)
        .then((response: AxiosResponse) => {
          this.currentTutorial = response.data
          console.log(response.data)
        })
        .catch((e: Error) => {
          console.log(e)
        })
    },

    updatePublished(status: boolean) {
      const data = {
        id: this.currentTutorial.id,
        title: this.currentTutorial.title,
        description: this.currentTutorial.description,
        published: status,
      }

      if (this.currentTutorial.id !== null && this.currentTutorial.id !== undefined) {
        TutorialDataService.update(this.currentTutorial.id, data)
          .then((response: AxiosResponse) => {
            console.log(response.data)
            this.currentTutorial.published = status
            this.message = 'The status was updated successfully!'
          })
          .catch((e: Error) => {
            console.log(e)
          })
      } else {
        this.message = 'Cannot update: Tutorial ID is missing.'
      }
    },

    updateTutorial() {
      if (this.currentTutorial.id !== null && this.currentTutorial.id !== undefined) {
        TutorialDataService.update(this.currentTutorial.id, this.currentTutorial)
          .then((response: AxiosResponse) => {
            console.log(response.data)
            this.message = 'The tutorial was updated successfully!'
          })
          .catch((e: Error) => {
            console.log(e)
          })
      } else {
        this.message = 'Cannot update: Tutorial ID is missing.'
      }
    },

    deleteTutorial() {
      if (this.currentTutorial.id !== null && this.currentTutorial.id !== undefined) {
        TutorialDataService.delete(this.currentTutorial.id)
          .then(() => {
            this.message = 'The tutorial was deleted successfully!'
            this.currentTutorial = {
              id: null,
              title: '',
              description: '',
              published: false,
            }
          })
          .catch((e: Error) => {
            console.log(e)
            this.message = 'Error deleting tutorial.'
          })
      } else {
        this.message = 'Cannot delete: Tutorial ID is missing.'
      }
    },
  },
}
</script>
