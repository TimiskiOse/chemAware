import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Volunteer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  What to Expect
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Exhibition
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Code of Conduct
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Resources</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Media Passes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p className="text-sm text-gray-400">
            © 2025 ChemAwere - Web Platform for Chemical Awareness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
