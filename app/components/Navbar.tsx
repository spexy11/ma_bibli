import Link from "next/link";
export default function Navbar() {
  return (
    <header className="bg-slate-800 p-4 text-white">
      <nav>
        <ul className="flex flex-col gap-4 md:flex-row">
          <li>
            <Link href="/" className="hover:text-slate-400">
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/books/new" className="hover:text-slate-400">
              ajouter un livre
            </Link>
          </li>
          <li>
            <Link href="/books/new" className="hover:text-slate-400">
              ajouter un livre
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
