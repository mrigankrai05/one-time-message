# 🎨 One-Time Cartoon Message App

A fun cartoon-style web application where users can send a secret message that can be viewed **only once**.
After the message is read, it is permanently deleted from the database.

---

## 🚀 Features

* 📨 Send a message with subject & content
* 🔐 Unique code generated for every message
* 📩 Receiver enters code to view message
* 🗑️ Message is deleted immediately after reading
* 🎨 Custom cartoon-style UI
* ❌ Form validation (cannot send empty subject/message)
* ⬅️ Back navigation
* 💾 MongoDB database storage

---

## 🛠 Tech Stack

* **Next.js 16 (App Router)**
* **JavaScript**
* **MongoDB**
* **Mongoose**
* **Custom CSS (Cartoon UI)**

---

## 📁 Project Structure

```
one-time-message/
│
├── app/
│   ├── page.js              # Landing Page
│   ├── send/page.js         # Send Message Page
│   ├── receive/page.js      # Receive Message Page
│   └── api/
│       ├── send/route.js
│       └── receive/route.js
│
├── lib/
│   └── mongodb.js
│
├── models/
│   └── Message.js
│
├── app/globals.css
├── package.json
└── README.md
```

---

## ⚙️ How It Works

### 📨 Sending a Message

1. User enters subject and message.
2. A unique 8-character code is generated.
3. Message is stored in MongoDB.
4. Code is displayed to sender.

---

### 📩 Receiving a Message

1. User enters the code.
2. Message is fetched using `findOneAndDelete()`.
3. Message is displayed.
4. Message is permanently deleted from database.

If code is reused → ❌ Message not found.

---

## 🔧 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd one-time-message
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env.local`

```
MONGODB_URI=your_mongodb_connection_string
```

---

### 4️⃣ Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 🔒 Database Schema

```js
{
  subject: String,
  content: String,
  code: String (unique),
  createdAt: Date
}
```

Messages are deleted immediately after being viewed.

---

## 🎨 UI Theme

* Cartoon-style design
* Thick black borders
* Puffy rounded buttons
* Playful shadows
* Sky gradient background

---

## 🌟 Future Improvements

* 🔐 Message encryption (AES)
* ⏳ Auto-expiry timer (TTL index)
* 📋 Copy code button
* 🎊 Confetti animation on open
* 🌍 Deploy to Vercel

---

## 📜 License

This project is open-source and free to use.

---

## 👨‍💻 Author

Built with ❤️ by **Mrigank Rai**