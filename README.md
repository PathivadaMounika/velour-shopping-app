VELOUR — Luxury Fashion E-Commerce Platform
A full-stack luxury fashion e-commerce web application built with HTML/CSS/JavaScript frontend and Java Spring Boot backend, featuring a complete shopping experience with OTP authentication, admin panel, and order management.

Features
Customer Side

* Product Catalogue — Browse products with category filtering and search
* Shopping Cart — Real-time quantity controls, subtotal, GST & shipping calculations
* Checkout — Multi-step checkout with delivery address and payment method selection
* OTP Authentication — Email-based OTP sign in via Gmail SMTP
* Order Tracking — View order history and status
* Responsive Design — Mobile-friendly layout

Admin Panel

* Dashboard — Revenue stats, order counts, product overview
* Product Management — Add, edit, delete products with image upload
* Order Management — View all orders, update order status
* User Management — View customers and their order history
* Admin Authentication — Protected routes with session guard
----------------------------------------------------------------------------------------------------------------------------------
Tech Stack
Frontend
* HTML5
* CSS3 Page structure and stylingVanilla JavaScriptDynamic UI
*  API callsBootstrap 5
*  Responsive grid layoutGoogle FontsCormorant Garamond + Jost typography

Backend
* Java 17Core language
* Spring Boot 3REST API framework
* Spring Data JPADatabase ORM
* Spring MailEmail OTP sendingMySQLRelational databaseMavenBuild tool
-------------------------------------------------------------------------------------------------------------------------------
Project Structure
velour-shopping-app/
│
├── src/main/java/com/twg/springboot/
│   ├── controllers/         
│   │   ├── ProductController.java
│   │   ├── CartController.java
│   │   ├── OrderController.java
│   │   ├── UserController.java
│   │   └── AuthController.java
│   │
│   ├── service/              
│   │   ├── ProductService.java
│   │   ├── CartService.java
│   │   ├── OrderService.java
│   │   ├── OtpService.java
│   │   ├── EmailService.java
│   │   └── FileStorageService.java
│   │
│   ├── entities/             
│   │   ├── Product.java
│   │   ├── Category.java
│   │   ├── Cart.java
│   │   ├── CartItem.java
│   │   ├── Order.java
│   │   ├── OrderItem.java
│   │   ├── User.java
│   │   └── OtpStore.java
│   │
│   ├── repositories/       
│   └── config/               
│
├── src/main/resources/
│   └── application.properties
│
├── frontend/                 
│   ├── index.html            
│   ├── product.html         
│   ├── cart.html             
│   ├── checkout.html         
│   ├── orders.html          
│   ├── signin.html          
│   ├── admin-login.html      
│   ├── admin-dashboard.html  
│   ├── admin-products.html   
│   ├── admin-orders.html     
│   ├── admin-users.html      
│   ├── css/                  
│   └── js/                  
│
└── uploads/                  
-------------------------------------------------------------------------------------------------------------------------------
Prerequisites

Java 17+
Maven 3.8+
MySQL 8+

1. Clone the repository
git clone https://github.com/PathivadaMounika/velour-shopping-app.git
cd velour-shopping-app

3. Setup MySQL database
CREATE DATABASE ecommerece_db;

5. Configure application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerece_db
spring.datasource.username=your_username
spring.datasource.password=your_password

file.upload-dir=/path/to/uploads

spring.mail.username=your_gmail@gmail.com
spring.mail.password=your_app_password

4. Run the backend
mvn spring-boot:run

6. Open the frontend
Open index.html in your browser or serve via Live Server.
------------------------------------------------------------------------------------------------------------------------------
 Screenshots

Home Page

<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/6d089990-22ae-49ce-a65f-3bf6cc556dc7" />


Product Detail

<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/8a1c63fa-4ba3-42d0-8a55-82446b66ad88" />

![WhatsApp Image 2026-03-10 at 8 40 21 PM](https://github.com/user-attachments/assets/850b7e42-2f12-4d64-a09f-5ccbde0bc427)




 Shopping Cart
<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/27623b80-cf30-499e-bd7f-85b8224a1ec4" />


 Checkout
 
<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/9c5a51f6-c0ea-4cf4-b631-46a3e3af0402" />


 Sign In (OTP)
 
<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/5283a534-f02e-4d03-b702-6366bcb6426d" />


 Admin Dashboard
 
<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/a33d1f3f-9cff-4511-bf8c-b9edf743dcb8" />


 Admin Products
 
<img width="1352" height="690" alt="image" src="https://github.com/user-attachments/assets/383522b7-7018-461d-9a95-ac2e06b656ec" />
------------------------------------------------------------------------------------------------------------------------------
Developer
Mounika Pathivada
Full Stack Developer
GitHub: @PathivadaMounika
