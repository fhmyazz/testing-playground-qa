# Test Plan - Testing Playground

## 1. Application Under Test
 - Nama: Testing Playground
 - Versi: 1.0.0
 - Deskripsi: Aplikasi publishing untuk latihan testing
- Repository: [https://github.com/fhmyazz/testing-playground-qa]

## 2. Scope
### In Scope
- Authentication (regis, login, logout, me)
- Posts (CRUD, draft/published, ownership)
- Likes (like, unlike)
- Comments (create, read, delete ownership)
- Search, filter, sort, pagination
- Authorization (role: user, admin)
- API Contract & status code
- Data Integrity (API vs Database)

### Out of Scope
- UI Responsive Design
- Security penetration testing
- Infra / deployment
- Email Notif

## 3. Test Environment
- OS: Windows 11
- Node. js: 20+
- Browser: Chrome
- Tools: Postman, Playwright, k6, SQlite
- Base URL: http://localhost:3000

## 4. Test Types
- Manual Explratory
- API Testing (manual + auto)
- UI Automation
- Performance Test
- Data Validation
- Regression Test

## 5. Test Strategy
- Manual Exploratory untuk memahami behavior
- API testing manual dengan Postman -> automation (supertest + Jest)
- UI Automation dengan Playwright (POM + Fixtures)
- Performance Test dengan k6
- Data Validation dengan SQL (SQLite)
- CI/CD dengan Github Actions

## 6. Entry Criteria
- Aplikasi bisa jalan local
- Database seed dengan data awal
- Tools testing Installed

## 7. Exit Criteria
- Semua test scenario critical & high sudah dieksekusi
- Bug Critical & high sudah dilaporkan
- Automation suite pass (API + UI Smoke)
- Performance baseline documented

## 8. Risk
Dokumen 3 - Risk Matrix
