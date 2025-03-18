
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UpcomingAppointments } from "@/components/appointments/UpcomingAppointments";
import { DoctorsList } from "@/components/appointments/DoctorsList";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { DoctorSearch } from "@/components/DoctorSearch";
import { BookAppointment } from "@/components/appointments/BookAppointment";

export const Appointments = () => {
  const [date, setDate] = useState<Date>();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleSearchResults = (results: any[]) => {
    setDoctors(results);
  };

  const openBookingDialog = (doctor: any) => {
    setSelectedDoctor(doctor);
    setBookingOpen(true);
  };

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Appointments</h1>
        <p className="text-muted-foreground">Schedule and manage your medical appointments</p>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="schedule">Schedule New</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <UpcomingAppointments fullView={true} />
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Find a Doctor</h2>
            <DoctorSearch onResultsFound={handleSearchResults} />
          </Card>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Select Date & Time</h2>
              <div className="space-y-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      disabled={(date) => {
                        // Disable past dates and weekends
                        const now = new Date();
                        now.setHours(0, 0, 0, 0);
                        const day = date.getDay();
                        return date < now || day === 0 || day === 6;
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </Card>
            
            {doctors.length > 0 ? (
              <DoctorsList 
                doctors={doctors} 
                onBookAppointment={openBookingDialog} 
              />
            ) : (
              <DoctorsList 
                onBookAppointment={openBookingDialog} 
              />
            )}
          </div>
        </TabsContent>
      </Tabs>
      
      {selectedDoctor && (
        <BookAppointment 
          doctor={selectedDoctor} 
          isOpen={bookingOpen} 
          onClose={() => {
            setBookingOpen(false);
            setSelectedDoctor(null);
          }} 
        />
      )}
    </div>
  );
};
