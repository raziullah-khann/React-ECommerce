# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


# create project
--> npm create vite@latest

# npm install
--> npm i

# install tailwind
--> npm install -D tailwindcss postcss autoprefixer
--> npx tailwindcss init -p

--> tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

--> 
  cd Shopping
  npm install
  npm run dev

# Folder structure
 src --> components, pages, context, redux, firebase

 src>components> --> navbar, footer, layout

# install headlessui.com
 --> it gives react component with tailwind css
 --> npm install @headlessui/react

# react Icons
-->npm install react-icons --save

# flaticom 
--> for icons

# svg icon in footer component

-->0. Create Layout Component
-->1. Create Navbar Component
-->2. Create HeroSection Component
-->3. Create Filter Component
-->4. Create Product Card Component
-->4.1 Create Track Component
-->5. Create Testimonial Component
-->6. Create Footer Component
-->7. Create Login and Sign Up Page 
-->8. Create Product Info page   
-->9. Create Cart page   
-->10. Create Modal Component => headless ui   
-->11. Create Dashboard page 
-->12. Create DashboardTab page (src/pages/admin/dashboard/)
-->13. Create AddProduct and Update Product page (src/pages/admin/page/)

# Backend Part
--> npm install @reduxjs/toolkit react-redux 
# What is Redux?

--> Redux is a state management library that allows you to manage the state of your JavaScript applications more efficiently and predictably.

# Step 1 --> Redux Toolkit
--> npm install @reduxjs/toolkit react-redux 

# Step 2 --> store.jsx - Create a Redux Store
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer :{

    },
    devTools: true
});

export default store;

# Step 3 --> Provide the Redux Store to React
--> It uses store through Provider from 'react-redux'

import { store } from './app/store'
import { Provider } from 'react-redux'
ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
)

# step4 cartSlice.jsx - Create a Redux State Slice

# step5 Add Slice Reducers to the Store

# step6 Checking Function

# Firebase Setup
 --> step 1 = create project in firebase --> go to web and give app name
 --> step 2 = Install firebase in Vs code --> npm install firebase
 --> step 3 = Create Configure.jsx

 --> Authentication ==> We use email/password signin method
 --> Firestore Database ==> We use Firestore Database

# signup page Authentication 
--> kisi bhi alert ko dikhane ke liye react-toastify use karenge
 import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
  //import globally
--> Create Loading bar component
--> createUserWithEmailAndPassword(auth, email, password)
user={}
userRef=collection(fireDB, 'user');
await addDoc(userRef, user)

# Login and Protected Route
 --> signInWithEmailAndPassword(auth, email, password)

# Protected Route
--> only admin have access to manage product and order, not user manage user  

--I make two protected route 1 for admin and 2 for user
admin
-->raziullahkhan349@gmail.com
-->@123@123

-->user
xyz@gmail.com
xyz123

# create Add and get Product 
-->Add Product 
-->Get Product from Firbase using useEffect

# Add Product on Firebase
--> in myState.jsx
# Get Product from firebase
--> in myState.jsx
# Update Product Delete Product from firebase
--> in myState.jsx

# Add to Cart Function
# Get Product on Cart Page

# Razorpay Integration and Order
step1 => copy and paste in index.html
--> <script src="https://checkout.razorpay.com/v1/checkout.js"></script>

--> razor pay provide a function on that fuction we set secrectkey,amount, currency...

-->Default card for testing purpose
card No => 4111 1111 1111 1111
Expiry Date => 02/26
Card Holder Name => Raziullah Khan(fake for testing purpose)
CVV => 123

# Order Page
-->Get the user order and display on order.jsx

# Order display on Dashboard

# User display on Dashboard

# Add Filter Logic
 
# Product info page

# pagination

# To create and use environment variables in a React project using Vite, you can follow these steps:

step.1 --> Create a .env file: In your project's root directory, create a file named .env. This file will contain your environment variables.

step.2 --> Define environment variables: Inside the .env file, define your environment variables. Each variable should follow the VITE_ prefix convention
example   
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here

step.3 --> Access environment variables in your code: You can access these environment variables in your code using import.meta.env.
const apiUrl = import.meta.env.VITE_API_URL;
const apiKey = import.meta.env.VITE_API_KEY;

step.4 --> Restart the development server: After creating or modifying the .env file, make sure to stop and restart the development server for the changes to take effect.

step.5 --> Use environment variables
<!-- <p>API URL: {apiUrl}</p>
      <p>API Key: {apiKey}</p> -->

