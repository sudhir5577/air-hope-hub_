import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";

const Checkout = () => {
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const pricePerUnit = 2000;
  const total = pricePerUnit * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Order Received!",
      description: "We'll process your order and send tracking information shortly.",
    });
  };

  return (
    <section id="checkout" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Get Your Monitor Today
          </h2>
          <p className="text-xl text-muted-foreground">
            Free shipping worldwide • 30-day money-back guarantee
          </p>
        </div>

        <Card className="shadow-elevated border-border">
          <CardHeader className="bg-gradient-card">
            <CardTitle className="text-2xl">Complete Your Order</CardTitle>
            <CardDescription>Join thousands making air quality accessible</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Summary */}
              <div className="bg-accent p-6 rounded-lg space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">AirSense IoT Monitor</h3>
                    <p className="text-sm text-muted-foreground">Budget-friendly air quality solution</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">₹{pricePerUnit}</div>
                    <div className="text-sm text-muted-foreground">per unit</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    max="100"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-32"
                  />
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-2xl text-primary">₹{total}</span>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" required placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" required placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required placeholder="123 Main Street" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" required placeholder="Mumbai" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State/Province</Label>
                    <Input id="state" required placeholder="Maharashtra" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">Postal Code</Label>
                    <Input id="zip" required placeholder="400001" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" required placeholder="India" />
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-accent/50 p-6 rounded-lg space-y-3">
                <h3 className="font-semibold">What's Included:</h3>
                <div className="space-y-2">
                  {[
                    "AirSense IoT Monitor",
                    "USB-C charging cable",
                    "Quick start guide",
                    "Mobile app access",
                    "1-year warranty",
                    "Free shipping worldwide"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-secondary" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full shadow-elevated">
                Place Order - ₹{total}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By placing your order, you agree to our terms and conditions. 
                30-day money-back guarantee.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Checkout;
