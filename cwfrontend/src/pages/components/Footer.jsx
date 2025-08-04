import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} Khaja Tales. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:text-green-300">Terms</a>
          <a href="#" className="hover:text-green-300">Privacy</a>
          <a href="#" className="hover:text-green-300">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;