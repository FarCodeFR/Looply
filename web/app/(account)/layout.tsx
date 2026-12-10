import { ChildrenProps } from "@/lib/types";

export default function AccountLayout({ children }: ChildrenProps) {
  return (
    <div>
      <nav>Mes achats · Mes annonces</nav>
      <main>{children}</main>
    </div>
  );
}
