import { Logo } from "@/components/logo";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/placeholder-data";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
             <div className="flex justify-center">
               <Logo />
             </div>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your artisan dashboard
            </p>
          </div>
          {children}
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <Image
          src={placeholderImages.loginArt.imageUrl}
          alt="Image"
          width="1920"
          height="1080"
          data-ai-hint={placeholderImages.loginArt.imageHint}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
