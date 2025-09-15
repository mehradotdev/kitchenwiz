import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center mb-4">
              <span className="text-2xl font-sans font-bold text-green-500 uppercase tracking-tight">
                KitchenWiz
              </span>
            </Link>
            <p className="text-gray-300 mb-4">
              Great food that saves time for what matters most.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 mr-2" />
                <a
                  href="mailto:mat@kitchenwiz.se"
                  className="hover:text-green-500 transition-colors"
                >
                  mat@kitchenwiz.se
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 mr-2" />
                <span>+46 123 456 789</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-sans font-bold uppercase text-white mb-4">
              Our Products
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/already"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  ALREADY - Meal Kits
                </Link>
              </li>
              <li>
                <Link
                  href="/backup"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  BACKUP - Frozen Meals
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  This Week's Menu
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-sans font-bold uppercase text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/store"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  Our Physical Store
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-green-500 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Location */}
          <div>
            <h3 className="font-sans font-bold uppercase text-white mb-4">
              Visit Our Store
            </h3>
            <div className="space-y-2">
              <div className="flex items-start text-gray-300">
                <MapPin className="h-4 w-4 mr-2 mt-1" />
                <div>
                  <p>Bolshedens industriväg 28</p>
                  <p>427 50 Billdal, Sweden</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 KitchenWiz. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link
              href="/terms-of-service"
              className="text-gray-400 hover:text-green-500 text-sm transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy-policy"
              className="text-gray-400 hover:text-green-500 text-sm transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
