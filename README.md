# Student Registration — UI Refresh

This repository contains a simple static student registration site. I modernized the UI and updated the login page to look more professional and responsive.

What I changed
# Student Registration — UI Refresh

This repository contains a small static student registration site. I modernized the UI and added a client-side registration + login flow for local testing.

What I changed
- Reworked `index.html` into a modern, accessible login page with client-side validation.
- Added `register.html` so users can create accounts (stored locally for demo).
- Rewrote `style.css` to use CSS variables, a clean color palette, improved form styles, and a responsive layout.

Preview locally

If you have Python installed, you can preview the site quickly by serving the folder:

```powershell
# from the project root
python -m http.server 8000
# then open http://localhost:8000
```

Or use VS Code Live Server and click "Go Live".

Registration & Login (local demo)
- A registration page is available at `register.html`. It stores usernames and SHA-256 password hashes in `localStorage` so you can test sign-up and sign-in flows without a backend.
- To test:
  1. Open `register.html`, create an account with a username and password (minimum 6 characters).
  2. After registration you'll be redirected to `dashboard.html` (demo). You can also sign in via `index.html`.

Security notes
- Passwords are hashed with SHA-256 in the browser before storage. This is suitable for demo/local testing only — for production you must use a secure backend, salted & slow hashing (bcrypt/argon2), HTTPS, and secure session handling.

Next steps (options I can implement)
- Convert `index.html` into a landing page and make `login.html` a separate dedicated login route.
- Restyle `dashboard.html` and `profile.html` to match the new design.
- Add a lightweight backend (Node/Express or Firebase) to persist users server-side and support real authentication.

If you'd like, I can proceed with any of the next steps — tell me which one to do next.
