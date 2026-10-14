# Test Scenarios — Testing Playground

## Authentication

### SC-AUTH-01: Register dengan data valid
- Priority: High
- Expected: 201, user dibuat, token dikembalikan

### SC-AUTH-02: Register dengan username < 3 karakter
- Priority: High
- Expected: 400

### SC-AUTH-03: Register dengan email invalid
- Priority: High
- Expected: 400

### SC-AUTH-04: Register dengan username duplikat
- Priority: High
- Expected: 409

### SC-AUTH-05: Login dengan kredensial valid
- Priority: Critical
- Expected: 200, token valid

### SC-AUTH-06: Login dengan password salah
- Priority: Critical
- Expected: 401

### SC-AUTH-07: Akses /me dengan token invalid
- Priority: Critical
- Expected: 401

### SC-AUTH-08: Akses /me setelah logout (token revoked)
- Priority: Critical
- Expected: 401

## Posts

### SC-POST-01: Create post published
- Priority: Critical
- Expected: 201

### SC-POST-02: Create post dengan title 4 karakter
- Priority: High
- Expected: 400

### SC-POST-03: Create post dengan title 5 karakter (boundary)
- Priority: High
- Expected: 201

### SC-POST-04: Create post dengan content 9 karakter
- Priority: High
- Expected: 400

### SC-POST-05: Create post dengan content 10 karakter (boundary)
- Priority: High
- Expected: 201

### SC-POST-06: Edit post milik sendiri
- Priority: High
- Expected: 200

### SC-POST-07: Edit post milik user lain
- Priority: Critical
- Expected: 403

### SC-POST-08: Delete post milik user lain
- Priority: Critical
- Expected: 403

### SC-POST-09: View draft milik user lain
- Priority: Critical
- Expected: 403

### SC-POST-10: Admin bisa edit post user lain
- Priority: High
- Expected: 200

## Likes

### SC-LIKE-01: Like post published
- Priority: High
- Expected: 201

### SC-LIKE-02: Like post yang sama 2×
- Priority: High
- Expected: 409

### SC-LIKE-03: Like draft
- Priority: High
- Expected: 400

### SC-LIKE-04: Unlike post yang belum di-like
- Priority: Medium
- Expected: 404

## Comments

### SC-COM-01: Comment di post published
- Priority: High
- Expected: 201

### SC-COM-02: Comment di draft
- Priority: High
- Expected: 400

### SC-COM-03: Delete comment milik user lain
- Priority: Critical
- Expected: 403

### SC-COM-04: Comment dengan content 1 karakter
- Priority: Medium
- Expected: 400

## Search / Pagination

### SC-SEARCH-01: Search dengan keyword yang ada
- Priority: Medium
- Expected: 200, hasil relevan

### SC-SEARCH-02: Search dengan keyword tidak ada
- Priority: Medium
- Expected: 200, array kosong

### SC-PAGE-01: Pagination page 1 vs page 2 tidak overlap
- Priority: Medium
- Expected: tidak ada duplikat id

### SC-PAGE-02: Pagination limit > 50
- Priority: Low
- Expected: limit di-cap ke 50