const request = require("supertest")
const BASE_URL = "http://localhost:3000"

async function login(username, password){
    const res = await request(BASE_URL)
        .post("/api/auth/login")
        .send({username, password})

    if(res.status !== 200){
        throw new Error(`Login ${username} gagal: ${res.status} ${res.body.error}`)
    }

    return res.body.data.token
}

module.exports = {login}