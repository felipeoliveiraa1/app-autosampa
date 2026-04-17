import { AppShell } from "@/components/app-shell";

export default function ClientAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell area="cliente">{children}</AppShell>;
}
