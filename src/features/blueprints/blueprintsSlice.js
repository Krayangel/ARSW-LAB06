import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import blueprintsService from '../../services/blueprintsService.js'

export const fetchAuthors = createAsyncThunk(
  'blueprints/fetchAuthors',
  async (_, { rejectWithValue }) => {
    try {
      const data = await blueprintsService.getAll()
      return [...new Set(data.map((bp) => bp.author))]
    } catch (e) {
      return rejectWithValue(e.message)
    }
  },
)

export const fetchByAuthor = createAsyncThunk(
  'blueprints/fetchByAuthor',
  async (author, { rejectWithValue }) => {
    try {
      const items = await blueprintsService.getByAuthor(author)
      return { author, items }
    } catch (e) {
      return rejectWithValue(e.message)
    }
  },
)

export const fetchBlueprint = createAsyncThunk(
  'blueprints/fetchBlueprint',
  async ({ author, name }, { rejectWithValue }) => {
    try {
      return await blueprintsService.getByAuthorAndName(author, name)
    } catch (e) {
      return rejectWithValue(e.message)
    }
  },
)

export const createBlueprint = createAsyncThunk(
  'blueprints/createBlueprint',
  async (payload, { rejectWithValue }) => {
    try {
      return await blueprintsService.create(payload)
    } catch (e) {
      return rejectWithValue(e.message)
    }
  },
)

const slice = createSlice({
  name: 'blueprints',
  initialState: {
    authors: [],
    byAuthor: {},
    current: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    clearCurrent(state) { state.current = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending,   (s) => { s.status = 'loading'; s.error = null })
      .addCase(fetchAuthors.fulfilled, (s, a) => { s.status = 'succeeded'; s.authors = a.payload })
      .addCase(fetchAuthors.rejected,  (s, a) => { s.status = 'failed'; s.error = a.payload })

      .addCase(fetchByAuthor.pending,   (s) => { s.status = 'loading'; s.error = null })
      .addCase(fetchByAuthor.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.byAuthor[a.payload.author] = a.payload.items
      })
      .addCase(fetchByAuthor.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload })

      .addCase(fetchBlueprint.pending,   (s) => { s.status = 'loading'; s.error = null })
      .addCase(fetchBlueprint.fulfilled, (s, a) => { s.status = 'succeeded'; s.current = a.payload })
      .addCase(fetchBlueprint.rejected,  (s, a) => { s.status = 'failed'; s.error = a.payload })

      .addCase(createBlueprint.fulfilled, (s, a) => {
        const bp = a.payload
        if (s.byAuthor[bp.author]) s.byAuthor[bp.author].push(bp)
        else s.byAuthor[bp.author] = [bp]
      })
  },
})

export const { clearCurrent } = slice.actions
export default slice.reducer