import React, { useContext, useEffect, useState, useMemo } from "react";
import Filter from "../../components/filter/Filter";
import Layout from "../../components/layout/Layout";
import myContext from "../../context/data/myContext";
import { useSelector } from "react-redux";
import Loader from "../../components/loader/Loader";

function Allproducts() {
  const [currentPage, setCurrentPage] = useState(1);
  const context = useContext(myContext);
  const { mode, product, searchKey, filterType, filterPrice } = context;

  
  const cartItems = useSelector((state) => state.cart);


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  //The purpose of this code is to automatically scroll the window to the top when the component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  //Pagination Logic
  const productsPerPage = 8;
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const records = useMemo(() => {
    return product.slice(firstIndex, lastIndex);
  }, [product, currentPage, productsPerPage]);
  const numberOfPages = Math.ceil(product.length / productsPerPage); //here number of pages calculate dynamic
  const numbers = [...Array(numberOfPages + 1).keys()].slice(1); //here i take numbers array

  const prevPage = () => {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const changeCurrentPage = (n) => {
    setCurrentPage(n);
  };

  const nextPage = () => {
    if (currentPage !== numberOfPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <Layout>
      <Filter />
      {product.length === 0 && <Loader />}
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-8 md:py-16 mx-auto">
          <div className="lg:w-1/2 w-full mb-6 lg:mb-10">
            <h1
              className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900"
              style={{ color: mode === "dark" ? "white" : "" }}
            >
              Our Latest Collection
            </h1>
            <div className="h-1 w-20 bg-pink-600 rounded"></div>
          </div>

          <div className="flex flex-wrap -m-4">
            {records
              .filter((obj) =>
                obj.title.toLowerCase().includes(searchKey.toLowerCase())
              )
              .filter((obj) =>
                obj.category.toLowerCase().includes(filterType.toLowerCase())
              )
              .filter((obj) => obj.price.includes(filterPrice))
              .map((item, index) => {
                const { title, price, imageUrl, id, size } = item;
                // console.log("title",title);
                return (
                  <div
                    onClick={() =>
                      (window.location.href = `/productinfo/${id}`)
                    }
                    key={index}
                    className="p-4 md:w-1/4  drop-shadow-lg "
                  >
                    <div
                      className="h-full border-2 hover:shadow-gray-100 hover:shadow-2xl transition-shadow duration-300 ease-in-out border-gray-200 border-opacity-60 rounded-2xl overflow-hidden"
                      style={{
                        backgroundColor: mode === "dark" ? "rgb(46 49 55)" : "",
                        color: mode === "dark" ? "white" : "",
                      }}
                    >
                      <div className="flex justify-center cursor-pointer">
                        <img
                          className=" rounded-2xl w-full h-80 p-2 hover:scale-110 transition-scale-110  duration-300 ease-in-out"
                          src={imageUrl}
                          alt="blog"
                        />
                      </div>
                      <div className="p-5 border-t-2">
                        <h2
                          className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1"
                          style={{ color: mode === "dark" ? "white" : "" }}
                        >
                          E-Shopping
                        </h2>
                        <h1
                          className="title-font text-lg font-medium text-gray-900 mb-3"
                          style={{ color: mode === "dark" ? "white" : "" }}
                        >
                          {title}
                        </h1>
                        <p className="leading-relaxed mb-3">Size {size}</p>
                        <p
                          className="leading-relaxed mb-3"
                          style={{ color: mode === "dark" ? "white" : "" }}
                        >
                          ₹{price}
                        </p>
                        {/* <div className=" flex justify-center">
                          <button
                            type="button"
                            onClick={() => addCart(item)}
                            className="focus:outline-none text-white bg-pink-600 hover:bg-pink-700 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm w-full  py-2"
                          >
                            Add To Cart
                          </button>
                        </div> */}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <nav
          className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
          aria-label="Pagination"
        >
          <a
            href="#"
            onClick={prevPage}
            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            Previous
          </a>
          {numbers.map((n, i) => (
            <a
              key={i}
              href="#"
              onClick={() => changeCurrentPage(n)}
              className={`relative inline-flex items-center px-4 py-2 border border-gray-300 ${
                currentPage === n ? "bg-gray-200" : "bg-white"
              } text-sm font-medium text-gray-700 hover:bg-gray-50`}
            >
              {n}
            </a>
          ))}
          <a
            href="#"
            onClick={nextPage}
            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
          >
            Next
          </a>
        </nav>
      </div>
    </Layout>
  );
}

export default Allproducts;
