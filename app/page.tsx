"use client";
import { Button } from "@/components/ui/button";

// Components UI
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Components 
import { ThemeToggle } from "@/components";

// Hooks
import { useAuth } from "@/hook";

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl">
            Bienvenido {user?.name || "👋"}
          </CardTitle>

          <ThemeToggle />
        </CardHeader>

        <CardContent className="space-y-6">
          <h1 className="text-3xl font-bold tracking-tight">
            Next.js 16 + Tailwind 🚀
          </h1>

          <div className="flex flex-col gap-3">
            <Button variant="destructive">
              Probando shadcn
            </Button>

            <Button variant="outline" onClick={logout}>
              Cerrar sesión
            </Button>
          </div>

          <div className="rounded-lg border p-4 bg-muted text-muted-foreground">
            Hola mundo con soporte dark/light
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
