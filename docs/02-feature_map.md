# Feature Map — Testing Playground

## 1. Authentication

| Fitur | Endpoint | Method | Auth Required | Aturan Bisnis |
|-------|----------|--------|---------------|---------------|
| Register | /api/auth/register | POST | ❌ | username 3-30, email valid, password ≥6, unik |
| Login | /api/auth/login | POST | ❌ | username + password cocok |
| Get current user | /api/auth/me | GET | ✅ | token valid |
| Logout | /api/auth/logout | POST | ✅ | token di-revoke |

## 2. Posts

| Fitur | Endpoint | Method | Auth Required | Aturan Bisnis |
|-------|----------|--------|---------------|---------------|
| List posts | /api/posts | GET | ✅ | hanya published + draft milik sendiri + admin |
| Get post | /api/posts/:id | GET | ✅ | draft hanya owner/admin |
| Create post | /api/posts | POST | ✅ | title 5-120, content 10-5000 |
| Update post | /api/posts/:id | PATCH | ✅ | hanya owner/admin |
| Delete post | /api/posts/:id | DELETE | ✅ | hanya owner/admin |
| Like post | /api/posts/:id/likes | POST | ✅ | hanya published, tidak duplikat |
| Unlike post | /api/posts/:id/likes | DELETE | ✅ | like harus ada |

## 3. Comments

| Fitur | Endpoint | Method | Auth Required | Aturan Bisnis |
|-------|----------|--------|---------------|---------------|
| List comments | /api/posts/:postId/comments | GET | ✅ | draft hanya owner/admin |
| Add comment | /api/posts/:postId/comments | POST | ✅ | content 2-1000, hanya published |
| Delete comment | /api/comments/:id | DELETE | ✅ | hanya owner/admin |

## 4. Search / Filter / Sort / Pagination

| Fitur | Parameter | Aturan |
|-------|-----------|--------|
| Search | q | cari di title, content, author |
| Filter status | status | published, draft |
| Sort | sort | newest, oldest |
| Pagination | page, limit | limit max 50, default 10 |