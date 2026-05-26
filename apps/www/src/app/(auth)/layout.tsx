import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-6">
        <Link
          href="/"
          className="flex items-center gap-2 w-fit"
          aria-label="Loci home"
        >
          <Image
            alt="Loci logo"
            src="/logo.svg"
            width={18}
            height={18}
            className="dark:invert"
          />
          <span className="text-xl font-semibold">Loci</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-4">
        {children}
      </main>
    </div>
  );
}
