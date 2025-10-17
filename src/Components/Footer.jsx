import React from "react";
import { Instagram, Mail, Phone } from "lucide-react"; 

const Footer = () => {
  return (
    <footer className=" text-white px-6 md:px-16 py-10">
      <hr className="border-t-2 border-white mb-10" />

      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-12 mb-10">
        <div>
          <p className="w-full md:w-4/5 text-sm leading-relaxed text-white">
            <strong className="text-3xl">KuEats</strong> is a campus-focused food delivery platform
            built for Karachi University. Students can easily order meals from
            any canteen across the campus and get them delivered hot and fresh.
            With real-time tracking, secure payments, and fast service, KuEats
            makes your lunch breaks more convenient than ever. Get 10% Discount on your 1st Order.
          </p>
        </div>

        <div>
          <p className="text-xl font-semibold mb-5">Company</p>
          <ul className="flex flex-col gap-2 text-white">
            <li className="hover: cursor-pointer">Home</li>
            <li className="hover: cursor-pointer">About Us</li>
            <li className="hover: cursor-pointer">Delivery</li>
            <li className="hover: cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-semibold mb-5">Get in Touch</p>
          <ul className="flex flex-col gap-2 text-white mb-4">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-white" />
              +(92) 341 235 9702
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-white" />
              contact@kueats.com
            </li>
          </ul>

          <div className="flex gap-4 mt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <Instagram className="w-5 h-5 text-white" />
            </a>
            <a
              href="mailto:contact@kueats.com"
              className="hover:scale-110 transition-transform"
            >
              <Mail className="w-5 h-5 text-white" />
            </a>
            <a href="tel:+923412359702" className="hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>

      
      <hr className="border-gray-300" />
      <p className="py-5 text-sm text-center font-bold text-white">
        © {new Date().getFullYear()} KuEats. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
