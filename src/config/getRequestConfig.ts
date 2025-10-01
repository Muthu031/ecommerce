import type { AxiosRequestConfig } from 'axios';

export const getRequestConfig = (customConfig: AxiosRequestConfig = {}): AxiosRequestConfig => {
    return {
        ...customConfig,
        headers: {
            'product_code': 'cyber',
            'Content-Type': 'application/json',
            ...customConfig.headers,
        },
    };
};