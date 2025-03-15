
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone, Video } from "lucide-react";

export const UpcomingAppointments = () => {
  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Dr. Sarah Wilson</h3>
            <p className="text-sm text-muted-foreground">Cardiologist</p>
            <div className="flex items-center mt-2 text-medical-blue">
              <Clock className="h-4 w-4 mr-2" />
              <span className="text-sm">Tomorrow at 10:00 AM</span>
            </div>
            <div className="flex items-center mt-1 text-medical-blue">
              <Video className="h-4 w-4 mr-2" />
              <span className="text-sm">Video Consultation</span>
            </div>
          </div>
          <Button variant="outline" className="text-medical-blue hover:text-medical-green">
            Join Call
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Dr. Michael Chen</h3>
            <p className="text-sm text-muted-foreground">General Physician</p>
            <div className="flex items-center mt-2 text-medical-blue">
              <Clock className="h-4 w-4 mr-2" />
              <span className="text-sm">Friday at 2:30 PM</span>
            </div>
            <div className="flex items-center mt-1 text-medical-blue">
              <MapPin className="h-4 w-4 mr-2" />
              <span className="text-sm">In-person Visit</span>
            </div>
          </div>
          <Button variant="outline" className="text-medical-blue hover:text-medical-green">
            View Details
          </Button>
        </div>
      </Card>
    </div>
  );
};
