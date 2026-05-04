# PRODIGY_FS_01 - Secure User Authentication System

This repository contains the completion of **Task 01** for the Full-Stack Web Development Internship at Prodigy InfoTech.

## 📝 Task Description
Implement a user authentication system with secure login and registration functionality. Users should be able to sign up for an account, log in securely, and access protected routes only after successful authentication. 

**Features Implemented:**
- 🔐 **Secure Password Hashing:** Utilized `bcrypt` to encrypt user passwords before storing them in the database.
- 🛡️ **Session Management:** Implemented robust JSON Web Token (JWT) sessions using `NextAuth.js`.
- 🚧 **Protected Routes:** Created a secure Dashboard that is completely inaccessible to unauthenticated users.
- ✨ **Modern UI/UX:** Designed a premium glassmorphism interface with Next.js, Tailwind CSS, and Framer Motion animations.
- 🗄️ **Database Integration:** Connected a local MySQL database via Prisma ORM for seamless data management.

## 💻 Tech Stack
- **Frontend:** Next.js 15, React, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Backend:** Next.js API Routes, NextAuth.js (v4)
- **Database:** MySQL (XAMPP), Prisma ORM

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/PRODIGY_FS_01.git
   cd PRODIGY_FS_01
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the Database:**
   Ensure XAMPP is running with MySQL enabled. Create a `.env` file in the root directory and add the following:
   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/prodigy_fs_01"
   NEXTAUTH_SECRET="your_super_secret_string"
   NEXTAUTH_URL="http://localhost:3000"
   ```
   *(Note: Adjust the port in `DATABASE_URL` if your XAMPP MySQL runs on a different port, like 3307).*

4. **Sync the Database Schema:**
   ```bash
   npx prisma db push
   ```

5. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📸 Preview
*(Add screenshots or a GIF of your landing page, login page, and dashboard here)*

---
**Developed during the Prodigy InfoTech Full-Stack Web Development Internship.**
