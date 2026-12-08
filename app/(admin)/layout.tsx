export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <aside>Modération</aside>
      <main>{children}</main>
    </div>
  );
}
