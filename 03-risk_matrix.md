# Risk Matrix — Testing Playground

Skala:
- Probability: 1 (Rendah) – 5 (Tinggi)
- Impact: 1 (Rendah) – 5 (Kritis)
- Risk Score: P × I

| Area | Risk | Probability | Impact | Score | Priority | Mitigasi |
|------|------|-------------|--------|-------|----------|----------|
| Authorization | User A bisa edit/hapus post User B | 3 | 5 | 15 | Critical | Test setiap endpoint dengan token berbeda |
| Authorization | User bisa lihat draft orang lain | 3 | 5 | 15 | Critical | Test GET post & comments draft |
| Authentication | Login dengan token invalid/expired | 4 | 4 | 16 | Critical | Test 401 untuk token invalid & revoked |
| Likes | Duplicate like lolos | 3 | 3 | 9 | High | Test POST like 2× |
| Comments | Comment di draft lolos | 3 | 3 | 9 | High | Test POST comment di draft |
| Posts | Validasi title/content bocor | 4 | 2 | 8 | High | Boundary test 4/5/6, 9/10/11, 119/120/121 |
| Search | Hasil search salah / tidak akurat | 3 | 2 | 6 | Medium | Test search di title, content, author |
| Pagination | Data hilang / duplikat antar halaman | 2 | 4 | 8 | Medium | Test page 1 & 2, cek total |
| Data Integrity | likeCount tidak sesuai DB | 3 | 3 | 9 | High | Bandingkan API response vs SELECT COUNT |