import apimock   from './apimock.js'
import apiclient from './apiClient.js'

// Si VITE_USE_MOCK no es exactamente 'false', usa el mock por defecto
const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

const blueprintsService = useMock ? apimock : apiclient

export default blueprintsService
