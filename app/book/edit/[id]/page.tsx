import TextArea from "@/app/components/TextArea";
import Button from "@/app/components/Button";
import { editbook, getBook } from "@/app/lib/api";
import { Suspense } from "react";
import Link from "next/link";
type EditTaskPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditPage(props: EditTaskPageProps) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Modifier le livre</h1>

      <Suspense fallback={<p>Chargement…</p>}>
        <EditForm params={props.params} />
      </Suspense>

      <Link href="/" className="mt-4 inline-block underline">
        Annuler
      </Link>
    </>
  );
}
async function EditForm(props: EditTaskPageProps) {
  const id = (await props.params).id;
  const book = await getBook(id);
  if (!book) {
    return <p>livre introuvable!</p>;
  }
  return (
    <form action={editbook} className="flex flex-col gap-4">
      <input type="hidden" name="id" value={book.id} />
      <h1>{book.title}</h1>
      <TextArea
        label="Résumé"
        name="summary"
        defaultValue={book.summary}
        required
      />
      <Button type="submit">Enregistrer</Button>
    </form>
  );
}
