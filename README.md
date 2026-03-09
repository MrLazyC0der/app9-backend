# 📝 Posts API

A RESTful API for managing posts and comments, built with **Node.js**, **Express**, and **Sequelize ORM**.

---

## 🚀 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for database management
- **MySQL / PostgreSQL** - Database *(adjust based on your setup)*

---

## 📁 Project Structure

```
├── DB/
│   ├── models/
│   │   ├── post.model.js
│   │   ├── user.model.js
│   │   └── comment.model.js
│   └── connection.js
├── src/
│   └── controllers/
│       └── post.controller.js
├── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/your-repo-name.git

# 2. Navigate to the project folder
cd your-repo-name

# 3. Install dependencies
npm install

# 4. Create your .env file
cp .env.example .env
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database
```

---

## 📌 API Endpoints

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/posts` | Create a new post |
| `DELETE` | `/api/posts/:postId` | Delete a post |
| `GET` | `/api/posts/:postId` | Get post details with user & comments |
| `GET` | `/api/posts/:id/comments/count` | Get comment count for a post |

---

### 📋 Request & Response Examples

#### ➕ Create Post
```http
POST /api/posts
Content-Type: application/json

{
  "title": "My First Post",
  "content": "Hello World!",
  "userId": 1
}
```
```json
{
  "success": true,
  "post": {
    "id": 1,
    "title": "My First Post",
    "content": "Hello World!",
    "userId": 1
  }
}
```

#### 🗑️ Delete Post
```http
DELETE /api/posts/1
Content-Type: application/json

{
  "userId": 1
}
```
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

#### 📄 Get Post Details
```http
GET /api/posts/1
```
```json
{
  "success": true,
  "post": {
    "id": 1,
    "title": "My First Post",
    "user": { "id": 1, "name": "Ahmed" },
    "comments": [{ "id": 1, "content": "Nice post!" }]
  }
}
```

#### 💬 Get Comment Count
```http
GET /api/posts/1/comments/count
```
```json
{
  "success": true,
  "commentCount": 5
}
```

---

## ▶️ Run the Project

```bash
# Development mode
npm run dev

# Production mode
npm start
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.
