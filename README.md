# **Product Showcase & Enquiry — Full Stack App**

**Tech Stack:** React, Node.js (Express), SQLite, HTML, CSS, JavaScript

This is a fully functional full-stack assignment project demonstrating product listing, search/filter, pagination, product details, enquiry submission, and admin enquiry retrieval.

---

# **🚀 Features**

## **Frontend (React)**

* Product list with:

  * Images

  * Name

  * Short description

  * Price

* Search products by name

* Filter products by category

* Pagination (server-side)

* Product details page with long description \+ large image

* Enquiry form:

  * Name (required)

  * Email (required \+ validation)

  * Phone (optional)

  * Message (required)

* Success & error feedback

* Responsive layout (mobile \+ desktop)

* Clean & simple UI

## **Backend (Node.js \+ Express)**

* REST API:

  * `GET /api/products?search=&category=&page=&limit=`

  * `GET /api/products/:id`

  * `POST /api/enquiries`

  * `GET /api/enquiries`

* Input validation \+ error handling

* SQLite database

* Seed & schema SQL files included

---

# **📂 Project Structure**

`product-showcase-enquiry/`  
 `├── backend/`  
 `│   ├── index.js`  
 `│   ├── db.js`  
 `│   ├── schema.sql`  
 `│   ├── seed.sql`  
 `│   ├── routes/`  
 `│   │     ├── products.js`  
 `│   │     ├── enquiries.js`  
 `│   ├── package.json`  
 `│`  
 `├── frontend/`  
 `│   ├── src/`  
 `│   │   ├── pages/`  
 `│   │   │     ├── Home.js`  
 `│   │   │     ├── ProductDetails.js`  
 `│   │   │     ├── EnquiryForm.js`  
 `│   │   ├── components/`  
 `│   │   │     ├── ProductCard.js`  
 `│   │   ├── App.js`  
 `│   │   ├── index.js`  
 `│   ├── package.json`

---

# **🛠 Backend Setup**

## **1\. Install dependencies**

`cd backend`  
`npm install`

## **2\. Create database**

`"C:\sqlite\sqlite3.exe" database.sqlite < schema.sql`  
`"C:\sqlite\sqlite3.exe" database.sqlite < seed.sql`

## **3\. Start backend**

`node index.js`

Backend runs at:

📌 [**http://localhost:3001**](http://localhost:3001)

---

# **🎨 Frontend Setup**

`cd frontend`  
`npm install`  
`npm start`

Frontend runs at:

📌 **http://localhost:3000**

---

# **🔌 API Endpoints**

### **GET /api/products**

`/api/products?search=head&category=Electronics&page=1&limit=6`

### **GET /api/products/:id**

Returns single product

### **POST /api/enquiries**

Body (JSON):

`{`  
  `"product_id": 1,`  
  `"name": "John Doe",`  
  `"email": "john@example.com",`  
  `"phone": "9999999999",`  
  `"message": "I want more details"`  
`}`

### **GET /api/enquiries**

Returns all enquiries

---

# **🧠 Assumptions & Trade-offs**

* SQLite chosen for simplicity and zero-install setup.

* Image URLs are external (Unsplash / iStock).

* Authentication for admin endpoints skipped (bonus).

* Basic validations added, but no advanced regex checks.

* UI kept simple and clean as per assignment scope.

---

# **🚧 Possible Improvements (With More Time)**

* Add JWT authentication for admin

* Add product categories dynamically

* Add unit tests (Jest / RTL)

* Add skeleton loading & error states

* Deploy backend with MySQL/PostgreSQL

* Add product management (CRUD)

* Add user login \+ dashboard

---

# **📦 Database Schema Diagram**

`products`  
`---------`  
`id (PK)`  
`name`  
`category`  
`short_description`  
`long_description`  
`price`  
`image_url`  
`created_at`

`enquiries`  
`---------`  
`id (PK)`  
`product_id (FK)`  
`name`  
`email`  
`phone`  
`message`  
`created_at`

---

# **💡 Deployment**

Frontend can be deployed on:

* Vercel (recommended)

* Netlify

Backend can be deployed on:

* Render (free, supports SQLite)

---


