import Link from "next/link";
import BookEntry from "./components/Book_entry";
import Button from "./components/Button";
import { deletebook, getBooks } from "./lib/api";
import { Suspense } from "react";
import { connection } from "next/server";

async function BookList() {
  await connection();
  const books = await getBooks();

  if (books.length === 0) {
    return <p className="mt-10 text-center">Aucun livre pour le moment.</p>;
  }

  return (
    <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {books.map((book) => (
        <li key={book.id}>
          <Link href={`/book/edit/${book.id}`} className="block">
            <BookEntry
              title={book.title}
              author={book.author}
              summary={book.summary}
            />
          </Link>
          <form
            className="mt-3 flex justify-center"
            action={deletebook.bind(null, book.id)}
          >
            <Button type="submit">supprimer</Button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="p-5">
      <div className="mx-auto max-w-5xl rounded-t-xl border-2 text-center">
        <h1>Bienvenue dans notre bibliothèque</h1>
      </div>
      <Suspense fallback={<p>Chargement...</p>}>
        <BookList />
      </Suspense>
    </div>
  );
}
