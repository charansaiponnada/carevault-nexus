
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Video, MapPin } from "lucide-react";
import { Doctor } from "@/components/DoctorSearch";

interface DoctorsListProps {
  doctors?: Doctor[];
  onBookAppointment: (doctor: Doctor) => void;
}

export const DoctorsList = ({ doctors, onBookAppointment }: DoctorsListProps) => {
  // Use provided doctors or default to an empty array
  const doctorsList = doctors || [];

  // Show default doctors if no search results
  const displayDoctors = doctorsList.length > 0 ? doctorsList : [
    {
      id: "1",
      first_name: "Sarah",
      last_name: "Wilson",
      specialization: "Cardiologist",
      insurance_accepted: ["Blue Cross", "Aetna", "UnitedHealthcare"],
      rating: 4.8,
      available_for_video: true,
      available_in_person: true
    },
    {
      id: "2",
      first_name: "Michael",
      last_name: "Chen",
      specialization: "General Physician",
      insurance_accepted: ["Medicare", "Blue Shield", "Kaiser"],
      rating: 4.9,
      available_for_video: true,
      available_in_person: false
    }
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Available Doctors</h2>
      <div className="space-y-4">
        {displayDoctors.map((doctor) => (
          <div key={doctor.id} className="border-b pb-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">Dr. {doctor.first_name} {doctor.last_name}</h3>
                <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                <div className="flex items-center mt-1">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm ml-1">{doctor.rating} ({Math.floor(doctor.rating * 20)} reviews)</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  {doctor.available_for_video && (
                    <span className="inline-flex items-center text-xs bg-medical-blue/10 text-medical-blue px-2 py-1 rounded">
                      <Video className="h-3 w-3 mr-1" /> Video Call
                    </span>
                  )}
                  {doctor.available_in_person && (
                    <span className="inline-flex items-center text-xs bg-medical-green/10 text-medical-green px-2 py-1 rounded">
                      <MapPin className="h-3 w-3 mr-1" /> In-person
                    </span>
                  )}
                </div>
              </div>
              <Button 
                className="bg-medical-blue hover:bg-medical-green"
                onClick={() => onBookAppointment(doctor)}
              >
                Book Now
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
