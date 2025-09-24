import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-white py-10 mt-10">
        <div className="container mx-auto flex justify-between gap-5">
          <div className="flex-1">
            <h3 className="text-2xl font-bold">AR Assignment System</h3>
            <p>
              AR Assignment system is a platform that centralizes, tracks, and
              manages requests or issues, converting them into unique
              "Assignment s" for efficient resolution and communication
            </p>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold">University</h3>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Our Mission</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Administator</a>
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold">Services</h3>
            <ul>
              <li>
                <a href="#">Education & Services</a>
              </li>
              <li>
                <a href="#">Student Stories</a>
              </li>
              <li>
                <a href="#">Download Apps</a>
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold">Information</h3>
            <ul>
              <li>
                <a href="#">Education & Services</a>
              </li>
              <li>
                <a href="#">Student Stories</a>
              </li>
              <li>
                <a href="#">Download Apps</a>
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold">Social Links</h3>
            <ul>
              <li>
                <a href="#">Education & Services</a>
              </li>
              <li>
                <a href="#">Student Stories</a>
              </li>
              <li>
                <a href="#">Download Apps</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-400">© 2025 Ph — Assignment System. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Footer;
