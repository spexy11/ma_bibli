import type { ReactNode } from "react";
type BOOk_entry_props = {
  title: string;
  auteur: string;
  children?: ReactNode;
};
export default function Book_entry(props: BOOk_entry_props) {
  return (
    <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-xl font-bold">{props.title}</h2>
      <h1 className="text-xl font-bold">{props.auteur}</h1>
      {props.children}
    </article>
  );
}
