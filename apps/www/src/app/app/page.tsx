import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AppPage() {
  const { data: session } = await auth.getSession();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">
        Welcome, {session.user.name ?? "there"}!
      </h1>
      <p className="text-muted-foreground text-sm">
        Your Loci workspace is coming soon.
      </p>
    </div>
  );
}
