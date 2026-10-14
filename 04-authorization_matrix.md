# Authorization Matrix — Testing Playground

Role:
- **Owner**: user yang membuat resource
- **Other User**: user login lain (bukan owner)
- **Admin**: role admin
- **Anonymous**: belum login

## Posts

| Action | Owner | Other User | Admin | Anonymous | Expected Status |
|--------|-------|------------|-------|-----------|-----------------|
| View published post | ✅ | ✅ | ✅ | ❌ | 200 / 401 |
| View own draft | ✅ | ❌ | ✅ | ❌ | 200 / 403 / 401 |
| View other's draft | ❌ | ❌ | ✅ | ❌ | 403 / 401 |
| Create post | ✅ | ✅ | ✅ | ❌ | 201 / 401 |
| Edit own post | ✅ | ❌ | ✅ | ❌ | 200 / 403 / 401 |
| Edit other's post | ❌ | ❌ | ✅ | ❌ | 403 / 401 |
| Delete own post | ✅ | ❌ | ✅ | ❌ | 200 / 403 / 401 |
| Delete other's post | ❌ | ❌ | ✅ | ❌ | 403 / 401 |
| Like published post | ✅ | ✅ | ✅ | ❌ | 201 / 401 |
| Like draft | ❌ | ❌ | ❌ | ❌ | 400 |
| Unlike post | ✅ | ✅ | ✅ | ❌ | 200 / 401 |

## Comments

| Action | Owner | Other User | Admin | Anonymous | Expected Status |
|--------|-------|------------|-------|-----------|-----------------|
| View comments (published) | ✅ | ✅ | ✅ | ❌ | 200 / 401 |
| View comments (draft) | ✅ | ❌ | ✅ | ❌ | 200 / 403 / 401 |
| Add comment (published) | ✅ | ✅ | ✅ | ❌ | 201 / 401 |
| Add comment (draft) | ❌ | ❌ | ❌ | ❌ | 400 |
| Delete own comment | ✅ | ❌ | ✅ | ❌ | 200 / 403 / 401 |
| Delete other's comment | ❌ | ❌ | ✅ | ❌ | 403 / 401 |

## Auth

| Action | Anonymous | Logged In | Expected |
|--------|-----------|-----------|----------|
| Register | ✅ | ✅ | 201 / 409 (duplikat) |
| Login | ✅ | ✅ | 200 / 401 |
| Get me | ❌ | ✅ | 200 / 401 |
| Logout | ❌ | ✅ | 200 / 401 |