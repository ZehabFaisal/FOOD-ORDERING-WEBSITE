import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white py-10 px-8 md:px-24 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-8">
        <div>
          <h2 className="text-3xl font-bold text-white underline mb-4">Foodie</h2>
          <p className="text-gray-400 leading-6">
            Your one-stop destination for delicious dishes, fast delivery, and great taste. 
            Order your favorite meals anytime, anywhere.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 underline">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer">Home</li>
            <li className="hover:text-orange-500 cursor-pointer">Dishes</li>
            <li className="hover:text-orange-500 cursor-pointer">About Us</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 underline">Customer Service</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer">FAQ</li>
            <li className="hover:text-orange-500 cursor-pointer">Returns</li>
            <li className="hover:text-orange-500 cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-orange-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4 underline">Get in Touch</h3>
          <p className="text-gray-400 flex flex-row gap-3 mt-2"> <FiMapPin className="mt-1" />  123 Foodie Street, Flavor Town</p>
          <p className="text-gray-400 flex flex-row gap-3 mt-2"> <FaPhoneAlt className="mt-1" /> +1 234 567 890</p>
          <p className="text-gray-400 flex flex-row gap-3 mt-2"> <MdEmail className="mt-1" />  support@foodie.com</p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="bg-orange-500 p-2 rounded-full hover:bg-orange-600">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-orange-500 p-2 rounded-full hover:bg-orange-600">
              <FaInstagram />
            </a>
            <a href="#" className="bg-orange-500 p-2 rounded-full hover:bg-orange-600">
              <FaTwitter />
            </a>
            <a href="#" className="bg-orange-500 p-2 rounded-full hover:bg-orange-600">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-white text-xl mt-6">
        &#169; {new Date().getFullYear()} <span className="text-orange-500 font-semibold">Foodie, Created by Zehab 
          Faisal </span> |
        All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;