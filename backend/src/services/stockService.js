const axios = require('axios');

const getStockQuote = async (symbol) => {
    try {
        const response = await axios.get(`https://finnhub.io/api/v1/quote`, {
            params: {
                symbol: symbol.toUpperCase(),
                token: process.env.STOCK_API_KEY
            }
        });

        if (response.data && response.data.c !== undefined) {
            return {
                currentPrice: response.data.c,
                highPrice: response.data.h,
                lowPrice: response.data.l,
                openPrice: response.data.o,
                previousClose: response.data.pc
            };
        } else {
            throw new Error('Invalid response from stock API');
        }
    } catch (error) {
        console.error(`Stock API Error: ${error.message}`);
        throw error;
    }
};

const getStockSymbols = async () => {
    try {
        const response = await axios.get(`https://finnhub.io/api/v1/stock/symbol`, {
            params: {
                exchange: 'US',
                token: process.env.STOCK_API_KEY
            }
        });
        return response.data;
    } catch (error) {
        console.error(`Stock API Error: ${error.message}`);
        throw error;
    }
};

const getStockCandles = async (symbol, resolution = 'D', from, to) => {
    try {
        const response = await axios.get(`https://finnhub.io/api/v1/stock/candle`, {
            params: {
                symbol: symbol.toUpperCase(),
                resolution,
                from,
                to,
                token: process.env.STOCK_API_KEY
            }
        });
        return response.data;
    } catch (error) {
        console.error(`Stock API Error: ${error.message}`);
        throw error;
    }
};

module.exports = {
    getStockQuote,
    getStockSymbols,
    getStockCandles
};
