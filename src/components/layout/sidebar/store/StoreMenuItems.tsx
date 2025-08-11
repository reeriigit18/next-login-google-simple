import { FaTachometerAlt, FaBoxOpen, FaThList, FaShoppingCart } from "react-icons/fa";

export const storeMenuItems = [
  { name: "Dashboard", path: "/store/dashboard", icon: <FaTachometerAlt /> },
  { name: "Products", path: "/store/products", icon: <FaBoxOpen /> },
  { name: "Product Types", path: "/store/product-types", icon: <FaThList /> },
  { name: "Orders", path: "/store/orders", icon: <FaShoppingCart /> },
];
