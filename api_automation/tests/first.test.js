import { BASE_URL } from '../helpers/config.js'
import {login} from '../helpers/auth.js'
import {test, expect} from '@jest/globals'
import request from 'supertest'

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

test("GET /api/auth/me tanpa token (401)", async() =>{
    const res = await request(BASE_URL)
        .get("/api/auth/me")

    expect(res.status).toBe(401)
    expect(res.body.success).toBe(false)
})

test("GET /api/auth/me dengan token (200)", async() => {
    const token = await login("alice", "Password123!")

    const res = await request(BASE_URL)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${token}`)

    expect(res.status).toBe(200)
    expect(res.body.data.user.username).toBe("alice")
})