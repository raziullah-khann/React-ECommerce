/* eslint-disable react/no-unescaped-entities */
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MyContext from "../../context/data/myContext";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../firebase/FirebaseConfig';
import { toast } from "react-toastify";
import { GrHide } from "react-icons/gr";
import { BiSolidShow } from "react-icons/bi";
import Loader from "../../components/loader/Loader";

function Login() {
  const { loading, setLoading } = useContext(MyContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const reset = () => {
    setEmail("");
    setPassword("");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  }

  const login = async (e) => {
    setLoading(true); 
    e.preventDefault(); // Prevent the default form submission behavior

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      
        toast.success("Login Successful", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      
      localStorage.setItem('user', JSON.stringify(result));
      reset();
      setTimeout(() => {
        navigate('/');
      }, 800);
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Login Failed", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      setLoading(false);
    }
  };

  // reset password handler
  const handleReset = () => {
    navigate('/reset');
  }

  return (
    <div className="flex justify-center items-center h-screen">
      {loading && <Loader />}
      <form onSubmit={login}> {/* Add the form tag and attach onSubmit handler */}
        <div className="bg-gray-800 px-10 py-10 rounded-xl">
          <div className="">
            <h1 className="text-center text-white text-xl mb-4 font-bold">
              Login
            </h1>
          </div>
          <div>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="username"
              name="email"
              className="bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Email"
            />
          </div>
          <div className="flex relative">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="bg-gray-600 mb-4 px-2 py-2 w-full lg:w-[20em] rounded-lg text-white placeholder:text-gray-200 outline-none"
              placeholder="Password"
            />
            <div onClick={togglePasswordVisibility} className="absolute right-5 top-5 transform -translate-y-1/2">
            {showPassword ? <GrHide size={40} /> : <BiSolidShow size={40} />}
            </div>
          </div>
          <div className="flex justify-center mb-3">
            <button type="submit" className="bg-yellow-500 w-full text-black font-bold px-2 py-2 rounded-lg">
              Login
            </button>
          </div>
          <div>
            <h2 className="text-white">
              Don't have an account{" "}
              <Link className="text-yellow-500 font-bold" to={"/signup"}>
                Signup
              </Link>
            </h2>
            <p onClick={handleReset} className="text-blue-500 cursor-pointer">Forgot Password</p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;
