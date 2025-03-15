
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Video, MapPin } from "lucide-react";

export const DoctorsList = () => {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Available Doctors</h2>
      <div className="space-y-4">
        <div className="border-b pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold">Dr. Sarah Wilson</h3>
              <p className="text-sm text-muted-foreground">Cardiologist</p>
              <div className="flex items-center mt-1">
                <Star className="h-4 w-4 text-yellow-400" />
                <span className="text-sm ml-1">4.8 (120 reviews)</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center text-xs bg-medical-blue/10 text-medical-blue px-2 py-1 rounded">
                  <Video className="h-3 w-3 mr-1" /> Video Call
                </span>
                <span className="inline-flex items-center text-xs bg-medical-green/10 text-medical-green px-2 py-1 rounded">
                  <MapPin className="h-3 w-3 mr-1" /> In-person
                </span>
              </div>
            </div>
            <Button className="bg-medical-blue hover:bg-medical-green">
              Book Now
            </Button>
          </div>
        </div>

        <div className="border-b pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold">Dr. Michael Chen</h3>
              <p className="text-sm text-muted-foreground">General Physician</p>
              <div className="flex items-center mt-1">
                <Star className="h-4 w-4 text-yellow-400" />
                <span className="text-sm ml-1">4.9 (198 reviews)</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center text-xs bg-medical-blue/10 text-medical-blue px-2 py-1 rounded">
                  <Video className="h-3 w-3 mr-1" /> Video Call
                </span>
              </div>
            </div>
            <Button className="bg-medical-blue hover:bg-medical-green">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
