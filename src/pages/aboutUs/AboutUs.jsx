import React from "react";
import Layout from "../../components/layout/Layout";

function AboutUs() {
  return (
    <Layout>
      <div className="about-us bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p className="text-lg text-gray-800 mb-4">
          Welcome to our website! We are dedicated to providing the best
          products/services to our customers.
        </p>
        <p className="text-lg text-gray-800 mb-4">
          Our company was founded on the principles of quality, integrity, and
          customer satisfaction.
        </p>
        <p className="text-lg text-gray-800">
          Feel free to explore our website to learn more about what we offer and
          how we can help you.
        </p>
      </div>
    </Layout>
  );
}

export default AboutUs;
