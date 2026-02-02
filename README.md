# 🔍 User Filter App (React + TypeScript)

A simple and interactive **user filtering application** built with **React**, **TypeScript**, and **Tailwind CSS**.  
You can search users by name, list all users, and remove users dynamically from the UI.

<img width="1152" height="596" alt="Ekran görüntüsü 2026-02-02 222606" src="https://github.com/user-attachments/assets/716788f2-eac2-41cf-8f98-177bbfb44daf" />
<img width="1148" height="227" alt="Ekran görüntüsü 2026-02-02 222620" src="https://github.com/user-attachments/assets/9e290823-21ac-4431-b826-ef0727bf1db3" />

---

## 🚀 Features

- 🔎 **Search users by name**
- 📋 **Show all users**
- ❌ **Delete users with a single click**
- ⚡ **Fast and reactive UI**
- 🎨 **Styled with Tailwind CSS**
- 🧠 **Written in TypeScript for type safety**

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-blue?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-⚡-purple?logo=vite)

---

## 📂 Project Structure

<img width="486" height="580" alt="image" src="https://github.com/user-attachments/assets/d0b114a2-7612-4aff-9310-c24c45a49dd9" />


## 🧩 Filtering Logic

const filteredUsers =
  input === "__ALL__"
    ? users
    : users.filter(user =>
        user.name.toLowerCase().includes(input.toLowerCase())
      );
      
Ara → filters users by input text

Hepsini Göster → displays all users

  Input Filtering
  
{input !== "" &&
          filteredUsers.map(user => (
            <div
              key={user.id}
              className="..."
            >
              {user.name}
              <CloseIcon
                className="..."
                onClick={() => handleDelete(user.id)}
                />


## Installation

git clone https://github.com/your-username/your-repo-name.git

cd your-repo-name

npm install

npm run dev

👤 Author

Özcan Ülger

-💼 [LinkedIn](https://www.linkedin.com/in/ozcan-ulger-39b4ba65/)

-📧 Email: ozcan.ulger@gmail.com


