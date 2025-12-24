import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import Impact from "@/components/Impact";
import Checkout from "@/components/Checkout";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Features />
      <Impact />
      <Checkout />
      <footer className="bg-muted py-8 text-center">
        <div className="container mx-auto px-4">
          <p className="text-muted-foreground">
            © 2025 AirSense. Making clean air accessible to everyone.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
