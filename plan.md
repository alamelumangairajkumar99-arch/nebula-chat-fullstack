# Nebula Chat – Week 2 Implementation Plan

> **Track:** Official FE+FSD Student Guidance Document — **Flow 2: ChatterBox (Chatting App)**  
> **Project Name & Branding:** **Nebula Chat**  
> **Stack:** React + Vite · Tailwind CSS + shadcn/ui · Express.js · Prisma + SQLite · Zod · bcrypt + JWT `httpOnly` Cookies · 3-Second Polling (MVP) · Vitest + Supertest  
> **Status:** Week 2 Planning Complete *(no implementation code added yet)*

---

## 1. Project Overview & Preserved Week 1 Status

Nebula Chat is a WhatsApp-style full-stack web chat application built across 15 weeks (3 hours/week). Users register and log in securely, view their conversations, start 1-to-1 chats (including seeded bot contacts), send and delete messages saved in SQLite via Prisma, see unread-count badges, search chats and message text, and receive new messages via **3-second polling**. **Socket.IO** is kept as an optional **Stretch** feature.

### Existing Week 1 Files (Preserved As-Is)
| File / Folder | Current Status | Later Alignment Note |
| :--- | :--- | :--- |
| `client/` (Vite + React) | Working on `http://localhost:5173` | Add Tailwind (Wk 3), shadcn/ui (Wk 4), React Router (Wk 5) |
| `client/src/App.jsx` | Fetches `/api/health`, shows status badge, has starter links | Replace with routed layout in Wks 3–5 |
| `server/server.js` | Express running on port `5000` with `GET /api/health` | Can stay or align to `server/src/index.js` when adding routes; `GET /api/health` updates to `{ ok: true, db: 'connected' }` in Wk 6 |
| `server/package.json` | Has `express`, `cors`, `dotenv` | `"main"` currently says `index.js`; add `start`/`dev` scripts and `prisma`, `zod`, `bcrypt`, `jsonwebtoken`, `cookie-parser` in later weeks |
| `.gitignore` | Already ignores `node_modules/`, `.env`, `dist/`, `*.db` | Ready for SQLite `.db` files |
| `.env.example` | Exists with `PORT=5000` | Add `CLIENT_URL`, `DATABASE_URL`, and dummy `JWT_SECRET` in later weeks |
| `project-brief.md` | Exists (Week 1 deliverable) | Still mentions MongoDB & Socket.IO — update later if you want docs fully synced |
| `.agents/rules/nebula-chat.md` | Exists (Week 1 rules) | Still mentions MongoDB & Socket.IO — update later if you want rules fully synced |

### Recommended Monorepo Target Layout (PDF p. 3)
```text
nebula-chat-fullstack/
├── client/
│   └── src/
│       ├── components/     # Sidebar, ChatHeader, ChatListItem, MessageBubble, Layout
│       ├── pages/          # Login, Chats, Profile, NotFound
│       ├── context/        # AuthContext
│       └── lib/api.js      # Fetch helper (credentials: 'include')
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── routes/
│   │   ├── middleware/     # requireAuth, error handler
│   │   ├── validators/     # Zod schemas
│   │   └── index.js
│   └── tests/              # Vitest + Supertest (Week 14)
├── .env.example
├── .gitignore
├── project-brief.md
├── plan.md                 # This file
├── feedback.md             # Created at Mid-Term (Week 8)
├── checklist.md            # Created during audit (Week 14)
└── README.md               # Final docs (Week 14)
```

---

## 2. Website Pages & Flow 2 UI Types

Flow 2 uses three UI types: **form page**, **list page**, and **two-pane master-detail**.

| Route | Page / View | UI Type | Week | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/login` | Login / Register | **Form page** | Wk 5 (real auth Wk 9) | Toggle between signing in and creating a new account; validated controlled inputs |
| `/profile` | Profile | **Form page** | Wk 5 | View/edit display name and status message with inline validation |
| `/chats` | Chat List | **List page** *(sidebar on desktop, full screen on mobile)* | Wk 3–5 | Searchable list of the user's conversations with avatar, name, last message, time, and unread badge; opens **New Chat** modal Dialog (Wk 4) |
| `/chats/:id` | Chat List + Chat Window | **Two-pane master-detail** *(desktop: sidebar + chat; mobile: chat only)* | Wk 3–5 | Active 1-to-1 conversation: header menu, message bubbles, date separators, Load older button, bot `typing...` indicator, input box |
| `*` | NotFound (`404`) | **Error / Fallback page** | Wk 5 | Friendly message and link back to `/chats` or `/login` |

> **Note:** "New Chat" is a **shadcn Dialog modal** inside `/chats` (Week 4 & Week 10), not a separate page.  
> **Theme:** Follow Nebula Chat's dark background with purple/blue accents; add a dark/light toggle persisted in `localStorage` in Week 13.

---

## 3. Wireframes Specification (2 Required, 1 Optional)

Wireframes are simple low-fidelity box layouts showing *where* elements sit before coding.

### Required Wireframe 1: Chat List (`/chats`)
- **Figma Link:** `<!-- Paste Figma link here -->`
- **Must include:**
  - Top bar / header with **Nebula Chat** title, API status badge (or user menu + Profile / Logout links)
  - **Search input** (filters by contact name or message text)
  - **New Chat button** (opens modal dialog listing other users)
  - Scrollable list of chat rows, each showing:
    - **Avatar** (circle with initials or icon; subtle badge for bot contacts)
    - **Contact / Conversation Name**
    - **Last message preview** (single line, truncated; matched text highlighted during search)
    - **Timestamp** of the last message
    - **Unread-count badge** (hidden when `0`, cleared when opened)
  - Empty state (*"No conversations yet"* / *"No chats found"*) and loading/error states
  - Responsive behavior: full width on mobile; fixed sidebar (`w-80`) on tablet/desktop

### Required Wireframe 2: Chat Window (`/chats/:id`)
- **Figma Link:** `<!-- Paste Figma link here -->`
- **Must include:**
  - **Chat Header:** Back button (mobile only), **avatar**, **name**, and **dropdown menu** (`Rename`, `Delete chat` with confirmation dialog)
  - **Scrollable Message Area:**
    - **Load older messages** button at the top (pagination via `?before=<messageId>`)
    - **Date separators** (`Today`, `Yesterday`, or date)
    - **Received message bubbles** (aligned left, neutral/grey style, sender label + timestamp)
    - **Sent message bubbles** (aligned right, Nebula purple/blue accent style, timestamp)
    - Small action menu on **own** message bubbles (`Delete` with confirmation dialog)
    - Temporary **`typing...`** indicator shown while waiting for a simulated bot reply
  - **Composer / Input Bar:** Text input box + **Send button** (supports pressing `Enter`)
  - Responsive behavior: single pane on mobile; right pane (`flex-1`) beside sidebar on desktop (`hidden md:block` toggle)

### Optional Wireframe 3: Login / Register or Profile Form
- **Figma Link (Optional):** `<!-- Optional: Paste Figma link here -->`
- **Suggested layout:** Centered card with Nebula Chat logo, email/password/name inputs, inline red validation messages, submit button, and switch link between Login and Register.

---

## 4. Database Schema & Mermaid ERD (Official 3 MVP Entities)

Following the official Flow 2 PDF, the MVP database uses **Prisma + SQLite** with **exactly three entities**: `User`, `Conversation`, and `Message`.

```mermaid
erDiagram
    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        boolean isBot
        datetime createdAt
    }

    CONVERSATION {
        int id PK
        string name
        datetime createdAt
    }

    MESSAGE {
        int id PK
        string text
        int senderId FK
        int conversationId FK
        datetime readAt
        datetime createdAt
    }

    USER }o--o{ CONVERSATION : "participants"
    USER ||--o{ MESSAGE : "sends"
    CONVERSATION ||--o{ MESSAGE : "contains (onDelete Cascade)"
```

### Beginner-Friendly Notes on the ERD
- **Many-to-many (`USER }o--o{ CONVERSATION`):** A user can join many conversations, and a conversation has participants (users). In Prisma, you define this directly on `User` and `Conversation`, and Prisma automatically manages the hidden join table in SQLite—no manual 4th MVP model needed.
- **One-to-many (`USER ||--o{ MESSAGE`):** One user can send many messages; each message has exactly one sender (`senderId`).
- **One-to-many (`CONVERSATION ||--o{ MESSAGE`):** One conversation contains many messages; each message belongs to one conversation (`conversationId`). Deleting a conversation cascades and deletes all its messages (`onDelete: Cascade`).
- **Bot contacts:** `isBot` (Boolean, default `false`) identifies the 4 seeded bot users added in Week 9.
- **Read tracking:** `readAt` is an **optional** `DateTime?` (`null` until read) added in Week 12. MVP scopes conversations to **1-to-1 chats** so this single field always produces accurate unread counts.
- **When each piece is added:**
  - **Week 6:** `Conversation` and `Message` (`id`, `text`, `sender` string temporarily, `createdAt`, `conversationId`)
  - **Week 9:** `User` (with `isBot`) + 4 seeded bot users
  - **Week 10:** `Conversation.participants` many-to-many relation + `Message.senderId` linked to `User`
  - **Week 12:** `Message.readAt` (`DateTime?`)
  - **Week 13:** Database indexes (`@@index`) on filtered/sorted fields

---

## 5. REST API Plan & Polling Strategy

### Real-Time Strategy Decision (Week 2)
- **MVP:** **3-second HTTP polling** (`GET /api/conversations/:id/messages?after=<lastMessageId>`) using `setInterval` inside `useEffect` with full defensive cleanup (see Q5 below).
- **Stretch:** **Socket.IO** real-time messaging (only after Weeks 1–12 are completed).

### Standard Rules for Every Route
- **Validation:** Validate incoming request bodies and query parameters with **Zod** (`400 Bad Request` with clear field errors on failure).
- **Security:** Always use Prisma **`select`** so `passwordHash` is **never** returned by any endpoint.
- **Auth Check Order (Protected Routes):**
  1. `requireAuth` checks JWT cookie → **`401 Unauthorized`** if missing/invalid/expired.
  2. Check resource exists → **`404 Not Found`** if missing.
  3. Check ownership / participation → **`403 Forbidden`** if not allowed.

### REST Endpoints Table
| Method | Endpoint | Login? | Week | Request Body / Query | Success Response | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | No | Wk 1 (DB Wk 6) | — | `200` `{ ok: true, db: "connected" }` *(currently `{ status, message }`)* | `500` |
| `POST` | `/api/auth/register` | No | Wk 9 | `{ name, email, password }` | `201` `{ user: { id, name, email, isBot, createdAt } }` + sets `httpOnly` JWT cookie | `400` validation / duplicate email |
| `POST` | `/api/auth/login` | No | Wk 9 | `{ email, password }` | `200` `{ user: { id, name, email, isBot, createdAt } }` + sets `httpOnly` JWT cookie | `400` validation, `401` `"Invalid email or password"` |
| `POST` | `/api/auth/logout` | No/Yes | Wk 9 | — | `200` `{ ok: true }` + clears cookie with matching options | — |
| `GET` | `/api/auth/me` | Yes | Wk 9 | — | `200` `{ user: { id, name, email, isBot, createdAt } }` | `401` |
| `GET` | `/api/users` | Yes | Wk 10 | — *(excludes self)* | `200` `[ { id, name, email, isBot } ]` | `401` |
| `GET` | `/api/conversations` | Yes | Wks 3–12 | Query: `?q=<max 100 chars>` | `200` `[ { id, name, participants, lastMessage, unreadCount, createdAt } ]` sorted by latest message | `400` invalid `q`, `401` |
| `POST` | `/api/conversations` | Yes | Wks 8–10 | `{ participantId, name? }` *(Zod; 1-to-1)* | `201` new conversation **OR** `200` existing 1-to-1 conversation | `400` validation / self-chat, `401`, `404` target user missing |
| `GET` | `/api/conversations/:id` | Yes (participant) | Wk 5 (auth Wk 10) | — | `200` `{ id, name, participants, createdAt }` | `401`, `403`, `404` |
| `PATCH` | `/api/conversations/:id` | Yes (participant) | Wk 8 (auth Wk 10) | `{ name }` *(2–40 chars)* | `200` updated conversation | `400`, `401`, `403`, `404` |
| `DELETE` | `/api/conversations/:id` | Yes (participant) | Wk 8 (auth Wk 10) | — | `204 No Content` *(cascade deletes messages for both users)* | `401`, `403`, `404` |
| `POST` | `/api/conversations/:id/read` | Yes (participant) | Wk 12 | — | `200` `{ updatedCount }` *(marks messages where `senderId !== req.user.id && readAt IS NULL`)* | `401`, `403`, `404` |
| `GET` | `/api/conversations/:id/messages` | Yes (participant) | Wk 7 (poll Wk 11) | Query: `?limit=50&before=<msgId>&after=<msgId>` (`limit` 1–100) | `200` `{ messages: [...], hasMore }` *(oldest top → newest bottom)* | `400` invalid `limit`/cursor, `401`, `403`, `404` |
| `POST` | `/api/conversations/:id/messages` | Yes (participant) | Wk 11 | `{ text }` *(trimmed, 1–1000 chars)* | `201` saved message *(triggers guarded 1–2s bot reply if partner has `isBot: true`)* | `400`, `401`, `403`, `404` |
| `DELETE` | `/api/messages/:id` | Yes (sender only) | Wk 12 | — | `204 No Content` | `401`, `403` not sender, `404` |

---

## 6. Architectural Decisions Log (`/grill-me` — 8 Questions)

### Decision 1 — Duplicate 1-to-1 Chats & Self-Chats
- **Choice:** Reuse existing 1-to-1 conversation and block self-chats.
- Before creating a direct conversation, check if one already exists between the two users; if so, return it (`200 OK`) instead of creating a duplicate (`201 Created` when newly created).
- Reject attempts to start a chat with yourself (`400 Bad Request`).

### Decision 2 — Strict Participant-Only Access & Shared Deletion
- **Choice:** Option A — Strict participant-only authorization.
- Only participants may read, rename, delete, send messages, or mark messages as read.
- Enforcement order: **`401 Unauthorized`** (`requireAuth`) → **`404 Not Found`** (missing conversation) → **`403 Forbidden`** (not a participant).
- Either participant can delete a shared 1-to-1 conversation; deletion uses `onDelete: Cascade` (removes the conversation and all messages for **both** users) and requires a UI `AlertDialog` warning that both users are affected.

### Decision 3 — Message Ordering & Deterministic Cursor Pagination
- **Choice:** Option A — Sort by `(createdAt, id)` with cursor pagination.
- Query newest messages ordered by `createdAt desc, id desc`, then reverse before sending/displaying so the oldest message is at the top and newest at the bottom.
- Use `?before=<messageId>` to load older messages without duplicates or skips.
- Use `?after=<lastMessageId>` for 3-second polling to fetch only newer messages.
- Compare both `(createdAt, id)` together so messages sharing the same timestamp remain deterministic.
- Default `limit = 50`, max `limit = 100`; return `400 Bad Request` for invalid or negative limits.

### Decision 4 — Simulated Bot Replies (`isBot`)
- **Choice:** Option A — Guarded `setTimeout` for the MVP.
- Save the user's message immediately and return `201 Created` without waiting for the bot.
- Schedule the bot reply after 1–2 seconds with `setTimeout` (reply picked from a small preset list such as *"Okay!"*, *"Sounds good"*, *"Tell me more."*).
- Inside the callback, verify the conversation still exists before inserting and wrap the Prisma call in `try/catch` so deleted chats or DB errors never crash the server.
- Trigger replies only when `!req.user.isBot` to prevent infinite bot loops.
- Three quick user messages produce three separate bot replies (one per message).
- Show a temporary `typing...` indicator in the UI while waiting for the reply to arrive via 3-second polling.
- **Known limitation:** Pending in-memory `setTimeout` replies are lost if the server restarts during the 1–2s window.

### Decision 5 — Defensive 3-Second Polling & Tab Visibility
- **Choice:** Option A + tab-visibility pause.
- Clear `setInterval` in `useEffect` cleanup whenever `conversationId` changes, the user leaves the chat page, or logs out.
- Use `AbortController` to cancel outdated in-flight requests when switching conversations or unmounting.
- Deduplicate incoming messages by unique message `id` before updating React state.
- Prevent overlapping poll requests (wait for the previous poll to finish before starting the next).
- On `401 Unauthorized`, stop polling and redirect to `/login`.
- On `403 Forbidden`, stop polling and show an access-denied message.
- Pause polling when the browser tab is hidden (`visibilitychange` / `document.hidden`) and resume when visible.

### Decision 6 — Strict `httpOnly` JWT Cookies & Startup Security
- **Choice:** Option A — Strict cookie and startup security.
- Hash passwords with `bcrypt` (or `bcryptjs` fallback if needed).
- Store JWT in an `httpOnly` cookie with:
  - `httpOnly: true`
  - `sameSite: 'lax'`
  - `secure: process.env.NODE_ENV === 'production'`
  - `maxAge`: **7 days**
- Configure CORS with exact `origin: process.env.CLIENT_URL` and `credentials: true` (never wildcard `*`).
- Include `credentials: 'include'` on every React `fetch` call needing auth.
- Use Prisma `select` so `passwordHash` is never exposed by any API response.
- Require `JWT_SECRET` in the environment and exit immediately on startup if missing (never use a hardcoded fallback).
- Clear the auth cookie on logout using matching cookie options.
- When `GET /api/auth/me` returns `401`, clear `user` from `AuthContext` and redirect protected routes to `/login`.
- Return generic `"Invalid email or password"` on failed logins.
- Add `helmet()` and `express-rate-limit` on `/api/auth/*` during Week 13 hardening.

### Decision 7 — 1-to-1 MVP `readAt` & Smart Mark-as-Read
- **Choice:** Option A — Keep 3-entity schema with 1-to-1 MVP chats.
- Keep `User`, `Conversation`, and `Message` with optional `readAt: DateTime?`.
- Limit MVP conversations to **1-to-1 chats** so the single `readAt` field produces accurate unread counts (group chats with per-user read tracking are Stretch).
- Call `POST /api/conversations/:id/read` when:
  1. The user opens a conversation, **and**
  2. A new message from the other user arrives via polling while the user is actively viewing that conversation and the tab is visible.
- On the server, update only messages where `conversationId = :id`, `senderId !== req.user.id`, and `readAt IS NULL` (never mark own messages read).
- Immediately reset that chat's `unreadCount` badge to `0` in the Chat List after success.

### Decision 8 — Hard Delete, Safe Search & Strict MVP Cut-Off
- **Message deletion (`DELETE /api/messages/:id`):**
  - Check `401` (auth) → `404` (exists) → `403` (`message.senderId !== req.user.id`).
  - Permanently delete row and return `204 No Content`.
  - Confirm with `AlertDialog` in the UI before deleting.
  - **Known limitation:** The other participant may still see a deleted message until refreshing or switching chats, because MVP polling only fetches newer messages (`?after=`).
- **Search (`GET /api/conversations?q=`):**
  - Restrict strictly to conversations where the logged-in user is a participant.
  - Validate `q` with Zod and cap length at **100 characters**.
  - Use parameterized Prisma queries only (no raw SQL concatenation).
  - Highlight matching text using normal React JSX rendering (never `dangerouslySetInnerHTML`).
- **MVP scope discipline:**
  - Complete all required Flow 2 MVP features (Weeks 1–12) before touching any Stretch items.
  - If behind schedule, cut in this order: **(1) Stretch items → (2) Optional polish → (3) Extra fields/pages**.
  - **Never cut:** database, authentication, core messaging, or Week 14 Vitest/Supertest tests.

---

## 7. MVP vs. Stretch Scope (Official PDF p. 3)

| MVP (Required for Full Marks) | Stretch (Optional — Only After Weeks 1–12 Complete) |
| :--- | :--- |
| Register / login / logout (`bcrypt` + `httpOnly` JWT cookie, `AuthContext`) | **Socket.IO** real-time messaging (replacing 3s polling) |
| Chat list & chat window backed by SQLite via Prisma | Live Socket.IO typing event between real users |
| New Chat (1-to-1, duplicate reuse, self-chat blocked) | Visual **`readAt` ticks** (double-check icons) |
| Send message saved to database + history pagination (`?before=`) | Emoji panel / reactions |
| Simulated bot reply (`isBot`, guarded `setTimeout`, temporary `typing...`) | Avatar image upload |
| **3-second polling** (`?after=`, defensive cleanup & tab-visibility pause) | 3D login scene |
| **`readAt` & unread-count badges** (cleared via `/read`) | Group chats (with proper per-user read tracking) |
| Search by contact name & message text (`?q=`, safe JSX highlight) | Message editing / soft delete / live delete sync |
| Delete own message (`403` for others, `AlertDialog` confirm) | Generative AI enhancements |
| Profile form (display name, status) + Zod validation | Free cloud deployment (Vercel / Render / Neon or Supabase) |
| Week 13 hardening (`helmet`, rate limit, error handler, ErrorBoundary, dark/light toggle) | |
| Week 14 tests (**8+ Vitest + Supertest**) + complete `README.md` | |

---

## 8. Official 15-Week Build Order & Gates (Flow 2)

| Week | Focus | Key Deliverables |
| :--- | :--- | :--- |
| **1** | Setup & Monorepo *(Done)* | `client/`, `server/`, `GET /api/health`, `.gitignore`, `.env.example`, rules, `project-brief.md` |
| **2** | **Planning *(Current)*** | **`plan.md`**, 2 wireframes (Chat List & Chat Window), 3-entity Mermaid ERD, API table, 8 `/grill-me` decisions |
| **3** | React + Tailwind Layout | `Sidebar`, `ChatHeader`, `Layout`, `ChatListItem`, `MessageBubble`, responsive two-pane, temp `GET /api/conversations` |
| **4** | shadcn/ui, MCP & Fetch | Init shadcn/ui (`avatar`, `input`, `button`, `scroll-area`, `dropdown-menu`, `dialog`), fetch API with loading/error, client search, New Chat Dialog |
| **5** | Routing & Forms → **Gate 1** | `react-router-dom` (`/login`, `/chats`, `/chats/:id`, `/profile`, `*`), temp `GET /api/conversations/:id`, validated forms, **`git tag v1-frontend`** |
| **6** | Prisma + SQLite & Seed | `Conversation` + `Message` models, migrate, `seed.js` (5 chats, 5–10 msgs each), DB-backed routes, `/api/health` DB check |
| **7** | Query & Pagination APIs | `?q=` search + last-message preview, `?limit=50&before=<id>` + Load older button, query validation |
| **8** | Zod CRUD & Mid-Term → **Gate 2** | `POST`/`PATCH`/`DELETE /api/conversations`, Zod validators, `AlertDialog` confirm, strict CORS, mentor review & **`feedback.md`** |
| **9** | Authentication | `User` model (`isBot`), seed 4 bots, `bcrypt` + JWT `httpOnly` cookie + `cookie-parser`, `/register`, `/login`, `/logout`, `/me`, `AuthContext`, `ProtectedRoute` |
| **10** | Authorization & Relations | `requireAuth`, `Conversation.participants` M:N + `Message.senderId`, `403` for non-participants, New Chat user list |
| **11** | Messaging & Polling | `POST /api/conversations/:id/messages` (Zod 1–1000 chars), guarded `setTimeout` bot reply, temp `typing...`, defensive 3s polling (`?after=`) |
| **12** | Unread, Search & Delete → **Gate 3** | `readAt` + `POST /api/conversations/:id/read`, `unreadCount` badge, message-text search + highlight, `DELETE /api/messages/:id`, date separators, **`git tag v2-mvp`** |
| **13** | Hardening & UX Polish | Global error handler, JSON 404, `helmet()`, `express-rate-limit` on `/api/auth/*`, `ErrorBoundary`, skeletons, toasts, dark/light toggle, Lighthouse, `@@index` *(+ max ONE Stretch item only if Wks 1–12 complete)* |
| **14** | Testing & Docs → **Gate 4** | Vitest + Supertest (8+ tests with `.env.test`), code audit, `checklist.md`, full `README.md`, optional deployment |
| **15** | Showcase & Viva | Fresh-clone verification, 3-minute demo video, 5 slides, live demo & viva practice |

---

## 9. Known MVP Limitations (Intentional Trade-Offs)
1. **Bot reply on server restart:** In-memory `setTimeout` replies pending during a restart are lost.
2. **Delete sync across clients:** Because MVP polling queries `?after=<lastMessageId>` for newer messages, the other participant sees a deleted message disappear after refreshing or switching conversations.
3. **1-to-1 chats only:** MVP restricts conversations to two participants so the single `Message.readAt` column stays accurate. Group chats require per-user read tracking (Stretch).

---

## 10. Week 2 Checkpoint
- [ ] Review and push `plan.md` to GitHub:
  ```bash
  git add plan.md
  git commit -m "Week 2: Add plan.md with Flow 2 ERD, API table, wireframes and grill-me decisions"
  git push
  ```
- [ ] Attach/paste your 2 Figma (or paper) wireframe links into Section 3 (`Chat List` and `Chat Window`).
- [ ] Confirm Week 2 status in the FE+FSD Tracker and show your mentor before starting Week 3.
