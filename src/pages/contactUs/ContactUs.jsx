import React from "react";
import Layout from "../../components/layout/Layout";

function ContactUs() {
  return (
    <Layout>
      <div className="contact-us p-4 bg-white shadow-md rounded-md">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p className="text-lg mb-2">
          If you have any questions or inquiries, feel free to get in touch with
          us.
        </p>
        <p className="text-lg mb-2">
          You can reach us via email, phone, or by visiting our office.
        </p>
        <p className="text-lg">We look forward to hearing from you!</p>
      </div>
    </Layout>
  );
}

export default ContactUs;
