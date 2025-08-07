## Full Stack Authentication App
A full-stack web application that provides user registration, login, password reset via email, profile management, and account deletion. The app consists of a Node.js + Express backend with a PostgreSQL database (Prisma ORM) and a React frontend.
## Description
This project implements a secure and user-friendly authentication system. Users can:
Register for a new account
Log in with their email and password
Reset their password using a token received via email
View their profile
Delete their account
Logout securely
## Dependencies
### Backend:
* Node.js v18+
* npm
* PostgreSQL v13+
* Prisma ORM
### Frontend:
* React
* Axios
## Installing
Clone the repository: [git@github.com:shahdfahad/MyFullStackApp1.git](ssh://git@github.com:shahdfahad/MyFullStackApp1.git)
Navigate into the project directory:
```bash 
cd login-demo
```
Install dependencies 
### Backend: 
```bash 
cd backend
npm install
```
### Frontend:
```bash 
cd login-demo
npm install
npm start
```

## Enviroment Variables 
Create a .env file inside your backend folder:
EMAIL_USER=shahdalnasban@gmail.com
EMAIL_PASS="tqdq mbdj xvwv pjjw"
DATABASE_URL="postgresql://reef:Shahdfahad2004@localhost:5433/my_local_db"
JWT_SECRET=mysecretkey1129
## Database Setup 
* Run Prisma migrations to create the required tables:
```bash 
cd backend
npx prisma migrate dev
```
* Open prisma studio to view database entries using:
```bash 
npx prisma studio
```
## Running the application
* start the backend Server 
```bash 
cd backend
npm start
```
(the backend server will run on: (http://localhost:4000
))
* start the frontend app
```bash 
cd login-demo
npm start
```
(the frontend will run on: (http://localhost:3000
))
## Features
User registeration and login
JWT-based authentication
Password reset via (Tokens) that is sent to the user's email
View profile including email and joined date
Delete account
Logout
## Help 
* Database connection error
make sure PostgreSQL is running and the DATABASE_URL is correct in the .env file
* Not receiving and email
Enable "Less secure app access" or use an app password for your Gmail account
* Frontend not connecting to backend
Add "proxy":( "http://localhost:4000" ) in frontend/package.json.
## Authors 
Shahd Alnasban
 [GitHub Profile](https://github.com/shahdfahad)
## Acknowledgments
* [Prisma Documentation](https://www.prisma.io/docs) - For database ORM setup and usage
* [Express.js Docs](https://expressjs.com/en/4x/api.html) - For backend API development
* [React Docs](https://react.dev/) - For frontend development guidance
[Axios Documentation](https://axios-http.com/docs/intro) - For handling HTTP requests in the frontend
* [NodeMailer Documentation](https://nodemailer.com/about/) - For sending emails via Gmail


