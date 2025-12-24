import impactImage from "@/assets/impact-family.jpg";

const Impact = () => {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground">
              Making a Difference
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When families know the air quality in their homes, they can take action. 
              Our monitors have helped thousands protect their loved ones.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">People Protected</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">85%</div>
                <div className="text-sm text-muted-foreground">Improved Awareness</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">30+</div>
                <div className="text-sm text-muted-foreground">Partner NGOs</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Money-Back Guarantee</div>
              </div>
            </div>
          </div>
          <div>
            <img 
              src={impactImage} 
              alt="Happy family benefiting from clean air monitoring" 
              className="w-full h-auto rounded-2xl shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
