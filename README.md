# Full Stack Authentication & RBAC System

A full-stack web application demonstrating JWT-based authentication and Role-Based Access Control (RBAC) using **Spring Boot** (backend) and **React + TypeScript** (frontend).

---

## Tech Stack

### Backend
- Java 17, Spring Boot 3.2
- Spring Security + JWT (jjwt 0.12)
- Spring Data JPA + Hibernate (H2 in-memory DB)
- MapStruct, Lombok, Maven
- Swagger/OpenAPI (Springdoc)

### Frontend
- React 18 + TypeScript
- Vite, React Router v6
- TanStack React Query
- Axios + Interceptors
- React Hook Form
- TailwindCSS

---

## Project Structure

```
rbac-project/
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/botmakers/rbac/
│   │   ├── config/           # Security, OpenAPI, MapStruct
│   │   ├── controller/       # REST controllers
│   │   ├── dto/              # Request/Response DTOs
│   │   ├── entity/           # User, Role entities
│   │   ├── exception/        # Custom exceptions + global handler
│   │   ├── repository/       # JPA repositories
│   │   ├── security/         # JWT utils + filter + UserDetailsService
│   │   └── service/          # Business logic
│   └── src/main/resources/
│       └── application.properties
└── frontend/                 # React application
    └── src/
        ├── api/              # Axios client + API functions
        ├── components/       # Reusable components
        ├── hooks/            # useAuth context + hook
        ├── pages/            # Login, Register, Dashboard
        └── types/            # TypeScript interfaces
```

---

## Setup Instructions

### Prerequisites
- Java 17 (check: `java -version`)
- Node.js 18+ (check: `node -v`)
- Maven 3.8+ (bundled in IntelliJ or check: `mvn -v`)

---

### Backend Setup (IntelliJ IDEA)

1. Open IntelliJ IDEA → **File → Open** → select the `backend/` folder
2. IntelliJ will auto-detect the Maven project and download dependencies
3. Wait for indexing to complete (progress bar at the bottom)
4. Open `src/main/java/com/botmakers/rbac/RbacApplication.java`
5. Click the **▶ Run** button (or press `Shift+F10`)
6. Backend starts at **http://localhost:8080**

**Swagger UI:** http://localhost:8080/swagger-ui.html  
**H2 Console:** http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:mem:rbacdb`)

---

### Frontend Setup (VS Code or Terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/public` | Public | Public content |
| GET | `/api/user` | USER, ADMIN | User-level content |
| GET | `/api/admin` | ADMIN only | Admin-level content |
| GET | `/api/me` | Authenticated | Current user profile |
| GET | `/api/admin/users` | ADMIN only | List all users |

---

## How It Works

1. **Register** at `/register` → choose USER or ADMIN role
2. **Login** at `/login` → JWT token stored in localStorage
3. **Dashboard** shows role-based content cards:
   - Public card: visible to everyone
   - User card: visible to USER and ADMIN
   - Admin card: visible only to ADMIN (locked for USER)
4. **JWT** is automatically attached to every API request via Axios interceptor
5. **401 responses** auto-redirect to login page

---

## Security Flow

```
Request → JwtAuthFilter → extract token → validate → set SecurityContext
                                                            ↓
                                              @PreAuthorize("hasRole('ADMIN')")
                                              @PreAuthorize("hasAnyRole('USER','ADMIN')")
```

---

## Screenshots

- Register page with role selection
- Login page
- Dashboard (USER view) — Admin card shows 🔒
- Dashboard (ADMIN view) — All 3 cards unlocked
