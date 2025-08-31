import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import MyContext from "./myContext";
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { toast } from "react-toastify";
import { fireDB } from "../../firebase/FirebaseConfig";

function MyState(props) {
  const [mode, setMode] = useState("light");

  const toggleModeHandler = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "rgb(17, 24, 39)";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
    }
  };

  const [loading, setLoading] = useState(false);

  const [products, setProducts] = useState({
    title: "",
    price: "",
    imageUrl: "",
    category: "",
    size: "",
    description: "",
    time: Timestamp.now(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  });

  const addProduct = async () => {
    if (
      products.title === '' ||
      products.price === '' ||
      products.imageUrl === '' ||
      products.category === '' ||
      products.size === '' ||
      products.description === ''
    ) {
      return toast.error("All Field are required");
    }

    setLoading(true);
    try {
      // in a try block we create a product
      //i want to store product info in fireStore then we need productRef = collection(fireDB, 'product') and addDoc(productRef, products)
      const productRef = collection(fireDB, "products");
      await addDoc(productRef, products);
      toast.success("Add Product Successfully");
      setTimeout(()=> {
        window.location.href='/dashboard';
      },800)
      getProductData();
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product");
      setLoading(false);
    }
  };

  const [product, setProduct] = useState([]);

  const getProductData = async () => {
    try {
      // query => it takes collection, collection take db and name
      setLoading(true);
      const q = query(collection(fireDB, "products"), orderBy("time"));

      const data = onSnapshot(q, (QuerySnapshot) => {
        let productArray = [];
        QuerySnapshot.forEach((doc) => {
          productArray.push({ ...doc.data(), id: doc.id });
        });
        setProduct(productArray);
        setLoading(false);
      });
      return () => data;
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  //edit handler
  const editHandler = (item) => {
    setProducts(item);
  }

  // updateHandler
  const updateProduct = async() => {
    setLoading(true);
    try {
      //kisi bhi doc ya database ko update karna ho to setDoc ka use karenge
      await setDoc(doc(fireDB, 'products', products.id), products);
      toast.success('Product Updated successfully');
      setTimeout(()=> {
        window.location.href="/dashboard";
      }, 800);
      getProductData();
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  const deleteProduct = async(item) => {
    setLoading(true);
    try {
      //kisi bhi document ya database ko delete karna ho to deleteDoc ka use karenge
      await deleteDoc(doc(fireDB, 'products', item.id), products);
      toast.success('Product Deleted successfully');
      getProductData();
      setLoading(false);
    } catch (error) { 
      console.log(error);
      setLoading(false);
    }
  }

//get order from Firebase using getDocs
const [order, setOrder] = useState([]);
const getOrderData = async() => {
  setLoading(true);
  try{
    const result = await getDocs(collection(fireDB, 'orders'));
    // console.log("result",result);
    const ordersArray = [];
    result.forEach((doc) => {
      ordersArray.push(doc.data());
      setLoading(false); 
    });
    setOrder(ordersArray);
    // console.log("ordersArray",ordersArray);
    setLoading(false);
  } catch (error) {
    console.log(error);
    setLoading(false);
  }
}

//Get User From firebase using getDocs()
const [user, setUser] = useState([]);

const getUserData = async() => {
  setLoading(true);
  try {
    const result = await getDocs(collection(fireDB, "users"));
    const usersArray = [];
    result.forEach((doc) => {
      usersArray.push(doc.data());
      setLoading(false);
    });
    setUser(usersArray);
    console.log("usersArray",usersArray);
  } catch (error) {
    console.log(error);
    setLoading(false);
  }
}

useEffect(() => {
  getProductData();
  getOrderData();
  getUserData();
}, []);

//filter state
const [searchKey, setSearchKey] = useState('');
const [filterType, setFilterType] = useState('');
const [filterPrice, setFilterPrice] = useState('');

  return (
    <MyContext.Provider
      value={{
        mode,
        toggleModeHandler,
        loading,
        setLoading,
        products,
        setProducts,
        addProduct,
        product,
        editHandler,
        updateProduct,
        deleteProduct,
        order,
        user,
        searchKey, setSearchKey, filterType, setFilterType, filterPrice, setFilterPrice
      }}
    >
      {props.children}
    </MyContext.Provider>
  );
}

MyState.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MyState;
