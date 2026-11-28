# 🎓 Campus Lost & Found Portal

### A Smart Digital Platform to Reconnect People with Their Lost Belongings

**🔍 Find What's Lost. Return What's Found. Build a Better Campus Community.**

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-VISIT_WEBSITE-2ea44f?style=for-the-badge)](https://suraj-0-tech.github.io/Lost-found/)

[![GitHub](https://img.shields.io/badge/GITHUB-VIEW_SOURCE_CODE-181717?style=for-the-badge&logo=github)](https://github.com/suraj-0-tech/Lost-found)

[![Backend](https://img.shields.io/badge/BACKEND-API_STATUS-blue?style=for-the-badge)](https://lost-found-backend-yt3t.onrender.com/api/health)

---

## 📌 About the Project

Losing personal belongings on a college campus is a common problem. Students frequently misplace valuable items such as identity cards, wallets, mobile phones, books, keys, and other belongings.

The **Campus Lost & Found Portal** is a full-stack web application developed to make reporting, finding, and recovering lost belongings easier and more organized.

Instead of depending on traditional notice boards or word-of-mouth communication, students can use this platform to report lost or found items, browse available listings, search for specific belongings, and submit claims.

The platform also provides a dedicated administrative dashboard where administrators can moderate listings, manage users, and monitor portal activities.

### 🎯 Project Goal

To create a centralized digital platform that connects students with their lost belongings and promotes a more organized, secure, and helpful campus community.

---

## ✨ Key Features

### 👨‍🎓 Student Features

- 🔐 **User Authentication** – Register and log in securely.
- 📢 **Report Lost Items** – Submit reports for belongings you have lost.
- 📦 **Report Found Items** – Help others recover their missing belongings.
- 📸 **Image Upload** – Attach photographs to item listings.
- 🔎 **Search & Filters** – Find items using keywords, category, location, date, and item type.
- 📋 **Browse Listings** – Explore approved lost and found items.
- 🤝 **Claim Management** – Submit claims and manage claim requests.
- 📊 **Personal Dashboard** – View your reported items and claims.
- ✅ **Item Resolution** – Mark items as resolved after successful recovery.

### 🛡️ Admin Features

- 🔑 **Administrative Access** – Dedicated admin dashboard.
- ✅ **Item Approval** – Review and approve submitted listings.
- ❌ **Item Rejection** – Reject inappropriate or invalid reports.
- 🗑️ **Listing Management** – Remove fake or duplicate listings.
- 👥 **User Management** – View and manage registered users.
- 🚫 **Account Control** – Block, unblock, or delete users.
- 📈 **Dashboard Statistics** – Monitor lost, found, resolved, and pending reports.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcryptjs |
| Image Upload | Multer |
| Version Control | Git & GitHub |
| Frontend Hosting | GitHub Pages |
| Backend Hosting | Render |

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
                👨‍🎓 STUDENT / ADMIN
                         |
                         ▼
                  🌐 FRONTEND
              HTML + CSS + JavaScript
                         |
                         ▼
                    REST API
                    Express.js
                         |
             ┌───────────┼───────────┐
             ▼           ▼           ▼
          AUTH API    ITEMS API   CLAIMS API
             |           |           |
             └───────────┼───────────┘
                         |
                         ▼
                  🗄️ MongoDB Atlas
```

The frontend communicates with the backend through REST API requests.

The backend handles authentication, item management, claims, administrative operations, image uploads, and database communication.

---

## 📂 Project Structure

```text
Lost-found/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   └── Claim.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── admin.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── itemController.js
│   │   ├── claimController.js
│   │   └── adminController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── claimRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── utils/
│   │   └── seedAdmin.js
│   │
│   ├── uploads/
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── search.js
│   │   ├── dashboard.js
│   │   └── admin.js
│   │
│   ├── index.html
│   ├── search.html
│   ├── dashboard.html
│   └── admin.html
│
├── docs/
│   └── GitHub Pages deployment files
│
└── README.md
```

### 📁 Folder Description

| Folder / File | Description |
|---|---|
| `backend/config/` | MongoDB database connection |
| `backend/models/` | Mongoose database schemas |
| `backend/middleware/` | Authentication, authorization, and upload middleware |
| `backend/controllers/` | Application business logic |
| `backend/routes/` | Express API route definitions |
| `backend/utils/` | Backend utility scripts |
| `backend/uploads/` | Uploaded item photographs |
| `frontend/css/` | Website styling |
| `frontend/js/` | Frontend JavaScript functionality |
| `docs/` | Frontend files published through GitHub Pages |

---

## ⚙️ Installation & Setup

Want to explore or run the project locally? Follow these steps.

### 1. Clone the Repository

```bash
git clone https://github.com/suraj-0-tech/Lost-found.git
cd Lost-found
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file inside the `backend/` directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_random_secret

CLIENT_ORIGIN=http://localhost:5500
```

**Important:**

- Configure your MongoDB Atlas connection string.
- Use a strong, private JWT secret.
- Set `CLIENT_ORIGIN` to the origin serving your frontend.
- Never upload your `.env` file or expose database credentials publicly.

### 4. Start the Backend

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

Check the API health endpoint:

```text
http://localhost:5000/api/health
```

### 5. Frontend Setup

The frontend is built using plain HTML, CSS, and JavaScript. No frontend framework or build process is required.

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Start a local development server:

```bash
python -m http.server 5500
```

Open the website:

```text
http://localhost:5500
```

Alternatively, use the Live Server extension in Visual Studio Code.

### 6. Production API Configuration

The deployed frontend communicates with the production backend.

**Production API Base URL:**

```javascript
const API_BASE = "https://lost-found-backend-yt3t.onrender.com/api";
```

---

## 🔌 API Documentation

All API endpoints are prefixed with:

```text
/api
```

Protected endpoints require JWT authentication:

```text
Authorization: Bearer <token>
```

### 🔐 Authentication APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create an account |
| POST | `/auth/login` | Public | Authenticate a user |
| GET | `/auth/me` | Logged in | Get current user profile |

### 📦 Item APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/items` | Logged in | Search and filter approved items |
| GET | `/items/mine` | Logged in | Get your own reports |
| GET | `/items/:id` | Logged in | Get item details |
| POST | `/items` | Logged in | Report a lost or found item |
| PATCH | `/items/:id` | Owner | Update an item report |
| DELETE | `/items/:id` | Owner/Admin | Delete an item report |
| PATCH | `/items/:id/claim` | Owner/Admin | Mark an item as resolved |

### 🤝 Claim APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/claims` | Logged in | Submit a claim |
| GET | `/claims/mine` | Logged in | Get your submitted claims |
| GET | `/claims/item/:itemId` | Owner/Admin | View claims for an item |
| PATCH | `/claims/:id` | Owner/Admin | Approve or reject a claim |

### 🛡️ Admin APIs

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/admin/items` | Admin | View all reports |
| PATCH | `/admin/items/:id/approve` | Admin | Approve a report |
| PATCH | `/admin/items/:id/reject` | Admin | Reject a report |
| DELETE | `/admin/items/:id` | Admin | Remove a listing |
| GET | `/admin/users` | Admin | View registered users |
| PATCH | `/admin/users/:id/block` | Admin | Block or unblock a user |
| DELETE | `/admin/users/:id` | Admin | Delete a user |
| GET | `/admin/stats` | Admin | View dashboard statistics |

### 🔒 Privacy & Access Control

- Protected routes require valid JWT authentication.
- Users can edit their own reports.
- Pending and rejected reports are visible only to their owner and administrators.
- Public item listings expose only the reporter's name.
- Reporter contact details are released to a claimant only after the reporter approves the claim.

---

## 🚀 Deployment

The application is deployed using separate hosting services for the frontend and backend.

| Component | Platform | Status |
|---|---|---|
| Frontend | GitHub Pages | ✅ Deployed |
| Backend | Render | ✅ Deployed |
| Database | MongoDB Atlas | ✅ Connected |

### 🌐 Live Application

| Service | Link |
|---|---|
| 🌍 Live Website | [Visit Website](https://suraj-0-tech.github.io/Lost-found/) |
| ⚙️ Backend Service | [Visit Backend](https://lost-found-backend-yt3t.onrender.com) |
| ❤️ API Health Check | [Check API Status](https://lost-found-backend-yt3t.onrender.com/api/health) |
| 💻 Source Code | [GitHub Repository](https://github.com/suraj-0-tech/Lost-found) |

---

## 📸 Application Screenshots

Screenshots of the application can be added here to demonstrate its interface and functionality.

Recommended screenshots:

| Page | Description |
|---|---|
| Login / Register | User authentication interface |
| Student Dashboard | Personal reports and claims |
| Browse Items | Lost and found item listings |
| Admin Dashboard | Item moderation and user management |

*Add your actual application screenshots to the repository and update this section with their image paths.*

---

## 🔮 Future Enhancements

The following features are planned for future versions of the project:

- 🤖 **AI Image Similarity** – Automatically match lost and found item photographs.
- 🔐 **QR Code & OTP Verification** – Improve item pickup verification.
- 📧 **Email Notifications** – Notify users about claim updates.
- 💬 **Real-Time Chat** – Enable communication between finders and owners.
- 📍 **Interactive Campus Map** – Display found item locations.
- 📊 **Advanced Analytics** – Add graphical reports using Chart.js.
- 🌙 **Dark Mode** – Provide an alternative website theme.
- 📱 **Mobile Application** – Develop a dedicated mobile version.
- 🏷️ **Automatic Categorization** – Detect item categories automatically.
- 🔔 **Push Notifications** – Notify users about important activities.
- 📷 **Barcode Scanning** – Support easier item identification.

*These are proposed extensions and are not part of the currently implemented core functionality.*

---

## 🎯 Project Objectives

1. Digitize the traditional campus lost and found process.
2. Provide a centralized platform for reporting lost and found belongings.
3. Make item discovery easier through search and filtering.
4. Improve communication between students and administrators.
5. Provide an organized system for managing item claims.
6. Reduce the chances of permanently losing valuable belongings.

---

## 🤝 Contributions

Suggestions and contributions are welcome!

If you want to contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## ⭐ Show Your Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

Your support motivates further development and improvements!

---

## 👨‍💻 Developer

**Developed by:** Suraj

**Project:** Campus Lost & Found Portal

**GitHub:** [suraj-0-tech](https://github.com/suraj-0-tech)

---

<p align="center">

### 💙 Making Campus Life Better, One Lost Item at a Time.

**Campus Lost & Found Portal**

</p>