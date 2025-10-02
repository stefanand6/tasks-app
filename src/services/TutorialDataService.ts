import http from '@/http-common'

class TutorialDataService {
  getAll() {
    return http.get('/tutorials')
  }

  get(id: string | number) {
    return http.get(`/tutorials/${id}`)
  }

  create(data: { title: string; description?: string; published?: boolean }) {
    return http.post('/tutorials', data)
  }

  update(id: string | number, data: { title: string; description?: string; published?: boolean }) {
    return http.put(`/tutorials/${id}`, data)
  }

  delete(id: string | number) {
    return http.delete(`/tutorials/${id}`)
  }

  findByTitle(title: string) {
    return http.get(`/tutorials?title=${title}`)
  }
}

export default new TutorialDataService()
