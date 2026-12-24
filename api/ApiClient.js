import { env } from '../utils/env';

class ApiClient {

    constructor(request){ 
        this.request= request;
        this.base = env.apiBaseUrl;
    }

    async login(username, password) {
        const response = await this.request.post(`${this.base}/auth/login`, {
            data: {username,password}
        });
        this.token = (await response.json()).token;
    }   
    



}
module.exports = { ApiClient };