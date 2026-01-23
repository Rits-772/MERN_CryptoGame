import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchSymbols = createAsyncThunk('stocks/fetchSymbols', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/stocks/symbols');
        return response.data.data;
    } catch (err) {
        return rejectWithValue(err.response.data.error || 'Failed to fetch symbols');
    }
});

export const fetchQuote = createAsyncThunk('stocks/fetchQuote', async (symbol, { rejectWithValue }) => {
    try {
        const response = await api.get(`/stocks/quote/${symbol}`);
        return response.data.data;
    } catch (err) {
        return rejectWithValue(err.response.data.error || 'Failed to fetch quote');
    }
});

const initialState = {
    symbols: [],
    currentQuote: null,
    loading: false,
    error: null,
};

const stocksSlice = createSlice({
    name: 'stocks',
    initialState,
    reducers: {
        clearStockError: (state) => {
            state.error = null;
        },
        clearQuote: (state) => {
            state.currentQuote = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Symbols
            .addCase(fetchSymbols.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchSymbols.fulfilled, (state, action) => {
                state.loading = false;
                state.symbols = action.payload;
            })
            .addCase(fetchSymbols.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Fetch Quote
            .addCase(fetchQuote.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchQuote.fulfilled, (state, action) => {
                state.loading = false;
                state.currentQuote = action.payload;
            })
            .addCase(fetchQuote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearStockError, clearQuote } = stocksSlice.actions;
export default stocksSlice.reducer;
