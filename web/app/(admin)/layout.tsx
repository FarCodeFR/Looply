import { ChildrenProps } from "@/lib/types";

export default function AdminLayout({ children }: ChildrenProps) {
  return (
    <div>
      <aside>Modération</aside>
      <main>{children}</main>
    </div>
  );
}
