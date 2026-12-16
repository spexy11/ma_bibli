import Field from "@/app/components/Field";
import TextArea from "@/app/components/TextArea";
import Button from "@/app/components/Button";
import { addBook } from "@/app/lib/api";

export default function AddPage() {
  return (
    <div className="p-5">
      <div className="mx-auto max-w-5xl rounded-t-xl border-2 text-center">
        <h1>Ajouter un livre</h1>
      </div>

      <form
        action={addBook}
        className="mx-auto mt-6 flex max-w-xl flex-col gap-4"
      >
        <Field label="Titre" name="title" required />
        <Field label="Auteur" name="author" required />
        <TextArea label="Résumé" name="summary" required />
        <Button type="submit">Ajouter</Button>
      </form>
    </div>
  );
}
