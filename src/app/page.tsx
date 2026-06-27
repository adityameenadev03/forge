export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-tight mb-4">
          Welcome to <span className="text-primary">Forge</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Building a modern Project Management Dashboard
        </p>
        <div className="text-sm text-muted-foreground">
          Next.js 15 + Supabase + TypeScript
        </div>
      </div>
    </div>
  );
}