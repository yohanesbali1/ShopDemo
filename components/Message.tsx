import Link from "next/link";

const actionClass =
  "mt-5 inline-block rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark";

export default function Message({
  title,
  text,
  action,
  href,
  onAction,
}: {
  title: string;
  text: string;
  action: string;
  href?: string;
  onAction?: () => void;
}) {
  return (
    <div role="status" className="rounded-xl border border-dashed border-slate-200 py-16 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-slate-500">{text}</p>
      {href ? (
        <Link href={href} className={actionClass}>
          {action}
        </Link>
      ) : (
        <button type="button" onClick={onAction} className={actionClass}>
          {action}
        </button>
      )}
    </div>
  );
}
