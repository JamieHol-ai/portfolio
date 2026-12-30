import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { work } from "@/data/work";
import Circuit from "@/components/Circuit";
import Navigation from "@/components/Navigation";

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

type Props = { params: { slug: string } };
function project(slug: string) {
  return work.find((p) => p.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: Props) {
  const p = project(params.slug);
  return { title: p.name + " | Jamie Holroyde", description: p.summary };
}

export default function Project({ params }: Props) {
  const p = project(params.slug);
  return (
    <>
      <Navigation />
      <main className="frame case">
        <a className="more" href="/#projects">
          <FiArrowLeft /> All projects
        </a>
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <p>{p.summary}</p>
        {p.slug === "formula-student" ? (
          <Circuit />
        ) : (
          <div className={"art " + p.slug}>
            <img alt={p.alt} src={p.image} />
          </div>
        )}
        {p.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {p.source && (
          <a className="action" href={p.source}>
            Source on GitHub <FiArrowUpRight />
          </a>
        )}
        <a className="more" href="/#projects">
          <FiArrowLeft /> All projects
        </a>
      </main>
    </>
  );
}
