import { useState, useCallback } from "react";

const domain = 'https://api.teamnewsunfoundation.org';

export const useHttp = () => {
    const [isLoading, setIsLoading] = useState(false);

    const httpRequest = useCallback(async (
        url,
        method = 'GET',
        body = null,
        isFormData = false
    ) => {
        const token = url === '/reset-password'
            ? localStorage.getItem('key')
            : localStorage.getItem('jwt-token');

        setIsLoading(true);

        try {
            const headers = {
                authorization: `Bearer ${token}`
            };

            let processedBody = null;

            if (body) {
                if (isFormData) {
                    processedBody = body;
                } else {
                    headers['content-type'] = 'application/json';
                    processedBody = JSON.stringify(body);
                }
            }

            const res = await fetch(`${domain}${url}`, {
                method,
                body: processedBody,
                headers,
            });

            let responseData;

            try {
                responseData = await res.json();
            } catch (error) {
                responseData = {
                    success: res.ok,
                    message: res.statusText,
                    data: null
                };
            }

            if (!res.ok || !responseData.success) {
                throw new Error(
                    responseData.message || 'An error occurred'
                );
            }

            return {
                data: responseData.data,
                message: responseData.message
            };

        } finally {
            setIsLoading(false);
        }
    }, []);

    return [httpRequest, isLoading];
};
