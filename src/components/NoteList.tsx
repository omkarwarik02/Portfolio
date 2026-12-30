import { Link } from "react-router-dom";

export type NoteListItem = {
  title: string;
  note: string;
  to?: string;
};

type NoteListProps = {
  heading: string;
  items: NoteListItem[];
};

export function NoteList({ heading, items }: NoteListProps) {
  return (
    <section className="flex flex-col gap-[22px]">
      <h2 className="m-0 text-body font-medium">{heading}</h2>

      <div className="group/list flex flex-col gap-[18px]">
        {items.map((item) => {
          const content = (
            <>
              <span>{item.title}</span>
              <span>{item.note}</span>
            </>
          );

          const rowClass =
            "flex flex-col transition-opacity duration-200 group-hover/list:opacity-45 hover:!opacity-100";

          return item.to ? (
            <Link key={item.title} to={item.to} className={rowClass}>
              {content}
            </Link>
          ) : (
            <div key={item.title} className={rowClass}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
