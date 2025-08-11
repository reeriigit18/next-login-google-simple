import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white p-4 min-h-screen">
      <h2 className="text-lg font-bold">Store Panel</h2>
      <nav>
        <ul>
          <li><Link href="/store/dashboard">Dashboard</Link></li>
          <li><Link href="/store/products">Manage Products</Link></li>
        </ul>
      </nav>
    </aside>
  );
}
