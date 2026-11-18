import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { SignOutButton } from "@/components/storefront/sign-out-button";
import { authOptions } from "@/lib/auth/options";
import { canAccessAdmin } from "@/lib/auth/permissions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  if (!canAccessAdmin(session.user.role)) redirect("/account");
  return <div className="min-h-screen bg-[#f4f5f2] lg:grid lg:grid-cols-[250px_1fr]"><AdminSidebar /><div><header className="flex min-h-16 items-center justify-between border-b bg-white px-4 lg:px-8"><div className="hidden items-center gap-2 text-sm text-black/50 sm:flex"><Search size={17} /> Search is available in each management area</div><div className="ml-auto flex items-center gap-3"><button className="grid h-11 w-11 place-items-center" aria-label="Notifications"><Bell size={19} /></button><span className="hidden text-sm sm:inline">{session.user.name} · {session.user.role}</span><SignOutButton /></div></header>{children}</div></div>;
}
