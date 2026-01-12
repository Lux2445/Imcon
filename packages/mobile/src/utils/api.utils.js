import { TokenUtils } from './token.utils';
import { ConfigUtils } from './config.utils';
export const ApiUtils = {
    async post(route, body) {
        return await fetch(`${ConfigUtils.url + route}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + TokenUtils.get(),
            },
            body: JSON.stringify(body),
        });
    },
    async get(route) {
        return await fetch(`${ConfigUtils.url + route}`, {
            method: 'GET',
            headers: { Authorization: 'Bearer ' + TokenUtils.get() },
        });
    },
};
