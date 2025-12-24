import pollutionImage from "@/assets/pollution-problem.jpg";

const Problem = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={pollutionImage} 
              alt="Air pollution crisis in developing urban areas" 
              className="w-full h-auto rounded-2xl shadow-card"
            />
          </div>
          <div className="space-y-6 order-1 md:order-2 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground">
              7 Million Lives Lost Annually
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Air pollution is one of the world's leading health risks, especially in developing regions. 
              But traditional air quality monitors cost hundreds of dollars—out of reach for the communities 
              that need them most.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-destructive mt-2"></div>
                <div>
                  <div className="font-semibold">91% of the world's population</div>
                  <div className="text-muted-foreground">Lives in areas with poor air quality</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-destructive mt-2"></div>
                <div>
                  <div className="font-semibold">Children are most vulnerable</div>
                  <div className="text-muted-foreground">Breathing polluted air affects development</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-destructive mt-2"></div>
                <div>
                  <div className="font-semibold">Awareness is the first step</div>
                  <div className="text-muted-foreground">You can't fix what you can't measure</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
