const API_URL = "https://localhost:4000";

class API{
    constructor() {
        this.API_URL = API_URL;
        this.headers = {
            "content-type": "application/json",
            Authorization:`bearer${localStorage.getItem("token")}`
        }
    }
    async getAllProducts() {
        try {
            const response = await fetch(`${this.API_URL}/products`, {
                method: "GET",
                headers:this.headers,
                
            })
            return response
        } catch(err) {
            return err
        }
    }
}

//open an class instance
const myAPI = new API();

export default myAPI;