import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import MyContext from "../../context/data/myContext";
import { toast } from "react-toastify";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import { Timestamp, addDoc, collection } from "firebase/firestore";
import Loader from "../../components/loader/Loader";
import { GrHide } from "react-icons/gr";
import { BiSolidShow } from "react-icons/bi";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const { loading, setLoading } = useContext(MyContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmShowPassword(!showConfirmPassword);
  };

  const reset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setPhoneNumber("");
  };

  const validation = () => {
    if (
      firstName === "" ||
      lastName === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === "" ||
      phoneNumber === ""
    ) {
      return toast.error("All fields are required!");
    }

    //password
    if (password !== confirmPassword) {
      return toast.error("password and confirm password must be same");
    }

    //email
    if (email.trim().length === 0) {
      return toast.error("Email is required");
    } else if (
      !email.includes("@") ||
      email.indexOf("@") === 0 ||
      email.indexOf("@") === email.length - 1 ||
      !/\.[a-zA-Z]+$/.test(email)
    ) {
      return toast.error("Invalid Email, Must be contain @");
    }

    //phone number
    if (phoneNumber.trim().length === 0) {
      return toast.error("PhoneNo is required");
    } else if (
      phoneNumber.trim().length > 0 &&
      phoneNumber.trim().length !== 10
    ) {
      return toast.error("Enter PhoneNo exact 10 digits");
    }
  };

  const signup = async (e) => {
    // console.log(name, email, password);
    e.preventDefault();
    setLoading(true);
    validation();
    //here we use try catch inside a try we keep user create logic
    //in a catch block write some logic during usercreate error
    try {
      const users = await createUserWithEmailAndPassword(auth, email, password);

      console.log(users);

      const user = {
        firstname: firstName,
        lastname: lastName,
        uid: users.user.uid,
        email: users.user.email,
        password: password,
        phoneNumber: phoneNumber,
        time: Timestamp.now(),
      };

      const userRef = collection(fireDB, "users"); //db aur collection name
      await addDoc(userRef, user);
      toast.success("Signup Successful");
      reset();
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Signup Failed");
      setLoading(false);
    }
  };

  return (
    <div className=" flex justify-center items-center h-screen">
      {loading && <Loader />}
      <form onSubmit={signup}>
        <div className=" bg-gray-800 px-10 py-10 rounded-xl ">
          <div className="">
            <h1 className="text-center text-white text-xl mb-4 font-bold">
              Signup
            </h1>
          </div>
          <div>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              name="firstname"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="First Name"
            />
          </div>
          <div>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              name="lastname"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Last Name"
            />
          </div>
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name="email"
              autoComplete="username"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Email"
            />
          </div>
          <div className="flex relative">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Password"
            />
            <div
              onClick={togglePasswordVisibility}
              className="absolute right-5 top-5 transform -translate-y-1/2"
            >
              {showPassword ? <GrHide size={40} /> : <BiSolidShow size={40} />}
            </div>
          </div>
          <div className="flex relative">
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Confirm Password"
            />
            <div
              onClick={toggleConfirmPasswordVisibility}
              className="absolute right-5 top-5 transform -translate-y-1/2"
            >
              {showConfirmPassword ? (
                <GrHide size={40} />
              ) : (
                <BiSolidShow size={40} />
              )}
            </div>
          </div>
          <div>
            <input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              type="number"
              className=" bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Phone Number"
            />
          </div>
          <div className=" flex justify-center mb-3">
            <button
              type="submit"
              className=" bg-red-500 w-full text-white font-bold  px-2 py-2 rounded-lg"
            >
              Signup
            </button>
          </div>
          <div>
            <h2 className="text-white">
              Have an account{" "}
              <Link className=" text-red-500 font-bold" to={"/login"}>
                Login
              </Link>
            </h2>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Signup;
