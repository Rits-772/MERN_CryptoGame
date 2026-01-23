import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { loadUser } from './authSlice'; // To refresh user balance after trade

export const fetchPortfolio = createAsyncThunk('portfolio/fetchPortfolio', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/portfolio');
        return response.data.data;
    } catch (err) {
        return rejectWithValue(err.response.data.error || 'Failed to fetch portfolio');
    }
});

export const buyStock = createAsyncThunk('trading/buy', async (tradeData, { dispatch, rejectWithValue }) => {
    try {
        const response = await api.post('/trading/buy', tradeData);
        dispatch(loadUser()); // Refresh balance
        dispatch(fetchPortfolio()); // Refresh portfolio
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data.error || 'Buy failed');
    }
});

export const sellStock = createAsyncThunk('trading/sell', async (tradeData, { dispatch, rejectWithValue }) => {
    try {
        const response = await api.post('/trading/sell', tradeData);
        dispatch(loadUser()); // Refresh balance
        dispatch(fetchPortfolio()); // Refresh portfolio
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data.error || 'Sell failed');
    }
});

const initialState = {
    holdings: [],
    loading: false,
    tradeLoading: false,
    error: null,
    tradeSuccess: null,
};

const portfolioSlice = createSlice({
    name: 'portfolio',
    initialState,
    reducers: {
        clearPortfolioError: (state) => {
            state.error = null;
        },
        resetTradeStatus: (state) => {
            state.tradeSuccess = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Portfolio
            .addCase(fetchPortfolio.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPortfolio.fulfilled, (state, action) => {
                state.loading = false;
                state.holdings = action.payload;
            })
            .addCase(fetchPortfolio.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Buy Stock
            .addCase(buyStock.pending, (state) => {
                state.tradeLoading = true;
                state.error = null;
                state.tradeSuccess = null;
            })
            .addCase(buyStock.fulfilled, (state, action) => {
                state.tradeLoading = false;
                state.tradeSuccess = action.payload.message;
            })
            .addCase(buyStock.rejected, (state, action) => {
                state.tradeLoading = false;
                state.error = action.payload;
            })
            // Sell Stock
            .addCase(sellStock.pending, (state) => {
                state.tradeLoading = true;
                state.error = null;
                state.tradeSuccess = null;
            })
            .addCase(sellStock.fulfilled, (state, action) => {
                state.tradeLoading = false;
                state.tradeSuccess = action.payload.message;
            })
            .addCase(sellStock.rejected, (state, action) => {
                state.tradeLoading = false;
                state.error = action.payload;
            });
    },
});

export const { clearPortfolioError, resetTradeStatus } = portfolioSlice.actions;
export default portfolioSlice.reducer;
