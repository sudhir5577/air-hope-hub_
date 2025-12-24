import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Radio, Gauge, Battery, Wifi, Laptop } from "lucide-react";

interface PartsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const parts = [
  {
    icon: Cpu,
    name: "Arduino Uno R3",
    description: "Main microcontroller board",
    specs: "ATmega328P, 16MHz, 32KB Flash",
    price: "₹450"
  },
  {
    icon: Radio,
    name: "ESP32 WiFi Module",
    description: "IoT connectivity",
    specs: "2.4GHz WiFi, Bluetooth 4.2",
    price: "₹350"
  },
  {
    icon: Gauge,
    name: "MQ-135 Air Quality Sensor",
    description: "Detects harmful gases",
    specs: "CO2, NH3, NOx, Alcohol, Smoke",
    price: "₹150"
  },
  {
    icon: Laptop,
    name: "0.96\" OLED Display",
    description: "Shows real-time readings",
    specs: "128x64 pixels, I2C interface",
    price: "₹200"
  },
  {
    icon: Battery,
    name: "Power Supply Module",
    description: "5V/3.3V regulation",
    specs: "USB-C charging, 2000mAh battery",
    price: "₹300"
  },
  {
    icon: Wifi,
    name: "Additional Components",
    description: "Breadboard, wires, resistors",
    specs: "Complete assembly kit included",
    price: "₹550"
  }
];

const PartsDialog = ({ open, onOpenChange }: PartsDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Parts & Components</DialogTitle>
          <DialogDescription>
            Detailed breakdown of our student-designed air quality monitor
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Parts List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parts.map((part, index) => (
              <Card key={index} className="border-border hover:shadow-card transition-all">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                      <part.icon className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{part.name}</h3>
                      <p className="text-xs text-muted-foreground">{part.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-primary">{part.price}</div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground pl-13">
                    {part.specs}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Total Cost Breakdown */}
          <Card className="bg-accent border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Cost Analysis</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Total Parts Cost</span>
                  <span className="font-semibold">₹2,000</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Assembly & Testing</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Mobile App Access</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="pt-2 border-t border-border flex justify-between font-bold">
                  <span>Final Price</span>
                  <span className="text-lg text-primary">₹2,000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Credentials */}
          <Card className="bg-gradient-card border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Project Credentials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-semibold text-foreground">Developed By</div>
                  <div className="text-muted-foreground">Engineering Students</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Technology</div>
                  <div className="text-muted-foreground">Open Source IoT</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Accuracy</div>
                  <div className="text-muted-foreground">±10% calibrated</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Certification</div>
                  <div className="text-muted-foreground">Student Innovation Award</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Code</div>
                  <div className="text-muted-foreground">Open Source (GitHub)</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Support</div>
                  <div className="text-muted-foreground">Community Driven</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Specifications */}
          <Card className="border-border">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold text-lg">Technical Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-semibold">Power Consumption</div>
                  <div className="text-muted-foreground">~200mA @ 5V</div>
                </div>
                <div>
                  <div className="font-semibold">Connectivity</div>
                  <div className="text-muted-foreground">WiFi 2.4GHz</div>
                </div>
                <div>
                  <div className="font-semibold">Update Rate</div>
                  <div className="text-muted-foreground">Every 5 seconds</div>
                </div>
                <div>
                  <div className="font-semibold">Operating Temp</div>
                  <div className="text-muted-foreground">-10°C to 50°C</div>
                </div>
                <div>
                  <div className="font-semibold">Dimensions</div>
                  <div className="text-muted-foreground">12 x 8 x 4 cm</div>
                </div>
                <div>
                  <div className="font-semibold">Weight</div>
                  <div className="text-muted-foreground">150g</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PartsDialog;
