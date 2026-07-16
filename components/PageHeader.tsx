import { Header } from "./Header";

type PageHeaderProps = {
  active: Parameters<typeof Header>[0]["active"];
  title: string;
};

export function PageHeader({ active, title }: PageHeaderProps) {
  return (
    <>
      <Header active={active} />
      <section className="page-hero">
        <div className="eyebrow">NVA Lab</div>
        <h1 className="page-title">{title}</h1>
      </section>
    </>
  );
}
