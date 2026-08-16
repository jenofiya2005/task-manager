# Tasklog — Task Management Application

A full-stack task management app built for the internship brief:
create, update, and track tasks, with user authentication and a
responsive UI.

## Tech stack (and why)

| Layer      | Tool                          | Why |
|------------|--------------------------------|-----|
| Frontend + Backend | **Next.js 14** (App Router) | One framework does both the UI (React) and the API (`/app/api/...` routes), so you don't run two separate servers. |
| Database   | **SQLite** via **Prisma**     | SQLite is just a file (`dev.db`) — no separate database server to install or configure. Prisma is the tool that lets us talk to it using normal JavaScript instead of raw SQL. |
| Auth       | Custom, using **JWT** + **bcryptjs** | Passwords are hashed with bcrypt before being saved (never stored as plain text). A signed JWT token is stored in an httpOnly cookie to keep a user logged in. |
| Styling    | **Tailwind CSS**               | Utility classes for a clean, responsive layout without writing a separate CSS file per component. |

## Project structure

```
app/
  api/
    auth/
      signup/route.js   -> POST create account
      login/route.js    -> POST log in
      logout/route.js   -> POST log out
      me/route.js        -> GET current logged-in user
    tasks/
      route.js            -> GET list tasks, POST create task
      [id]/route.js       -> GET/PUT/DELETE a single task
  login/page.js           -> Login form
  signup/page.js          -> Signup form
  dashboard/page.js       -> Main app screen (protected)
  layout.js, page.js, globals.css
components/
  Navbar.js, TaskForm.js, TaskItem.js
lib/
  prisma.js               -> Database connection
  auth.js                 -> JWT + cookie helper functions
prisma/
  schema.prisma           -> Database table definitions (User, Task)
middleware.js              -> Blocks access to /dashboard if not logged in
```

## How to run this on your computer

You'll need [Node.js](https://nodejs.org) installed (version 18 or higher).

1. **Open a terminal in this project folder.**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your environment file:**
   ```bash
   cp .env.example .env
   ```
   You can leave the values as they are for local development. In a real
   production app you'd change `JWT_SECRET` to a long random string.

4. **Set up the database** (this creates `dev.db` and the tables):
   ```bash
   npx prisma migrate dev --name init
   ```
   Say yes to any prompts. This also generates the Prisma Client.

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser** to [http://localhost:3000](http://localhost:3000)

You should see a landing page. Click **Create account**, sign up, and
you'll land on your task dashboard.

### Useful extra commands
- `npx prisma studio` — opens a visual browser for your database, so you
  can see the raw User/Task rows. Great for debugging.
- `npm run build` then `npm start` — runs a production build (useful if
  you need to demo or deploy it).

## How the pieces fit together (for your report / demo)

1. **Signup/Login** → the browser sends the form to `/api/auth/signup` or
   `/api/auth/login`. The server checks the password (using bcrypt to
   compare a hash, never the raw password), then signs a JWT and sets it
   as an httpOnly cookie.
2. **Protected pages** → `middleware.js` checks every request to
   `/dashboard` for that cookie. No cookie → redirected to `/login`.
3. **Dashboard loads data** → the page calls `/api/auth/me` (who am I?)
   and `/api/tasks` (my tasks) using `fetch`. This is the "API
   integration" the brief asks for — the frontend and backend talk over
   HTTP using JSON.
4. **CRUD** → creating, editing, deleting, and changing a task's status
   all call the `/api/tasks` routes, which use Prisma to read/write
   SQLite, always scoped to `userId` so users can only see their own
   tasks.
5. **Responsive design** → Tailwind's layout (`max-w-2xl mx-auto`, flex
   wrapping, etc.) adapts from mobile to desktop automatically — resize
   your browser to check.

## Possible next steps (optional, if you have extra time)
- Add real-time updates with WebSockets (e.g. using `socket.io` or
  Pusher) so task changes appear live without a refresh — the brief
  marks this as optional.
- Add task sorting/search, or due-date reminders.
- Deploy it (e.g. Vercel for the app + a hosted Postgres for production,
  since SQLite is best for local development).
