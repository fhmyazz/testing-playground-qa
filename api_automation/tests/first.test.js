const request = require('supertest');
const BASE_URL = "http://localhost:3000"

test("alice login succeed", async() =>{
    const res = await request(BASE_URL)
        .post("/api/auth/login")
        .send({"username": "alice", "password": "Password123!"})

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.token).toBeDefined()
    expect(res.body.data.user.username).toBe("alice")
})

test("invalid username", async() =>{
    const res = await request(BASE_URL)
        .post("/api/auth/login")
        .send({"username": "inisiapa", "password": "Password123!"})

    expect(res.status).toBe(401)
    expect(res.body.success).toBe(false)
    expect(res.body.error).toBe("Invalid username or password")
})

test("GET /api/auth/me tanpa token -> 401", async() =>{
    const res = await request(BASE_URL).get("/api/auth/me")

    expect(res.status).toBe(401)
    expect(res.body.success).toBe(false)
})