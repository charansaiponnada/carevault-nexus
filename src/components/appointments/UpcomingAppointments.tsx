
import React from 'react';
import { Card } from "@/components/ui/card";
import { Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface UpcomingAppointmentsProps {
  fullView?: boolean;
}

export const UpcomingAppointments: React.FC<UpcomingAppointmentsProps> = ({ fullView = false }) => {
  const appointments = [
    { id: 1, doctor: "Dr. Sarah Wilson", date: "Jun 15, 2025", time: "10:00 AM", type: "Checkup", status: "Confirmed" },
    { id: 2, doctor: "Dr. James Miller", date: "Jun 22, 2025", time: "2:30 PM", type: "Follow-up", status: "Pending" }
  ];

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
        <Calendar className="h-5 w-5 text-medical-blue" />
      </div>
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="flex items-center justify-between border-b pb-2">
            <div>
              <p className="font-medium">{appointment.doctor}</p>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-3 w-3 mr-1" />
                {appointment.date}
                <Clock className="h-3 w-3 ml-2 mr-1" />
                {appointment.time}
              </div>
              <div className="flex items-center mt-1">
                <Badge variant={appointment.status === "Confirmed" ? "default" : "outline"}>
                  {appointment.status}
                </Badge>
                <span className="text-xs ml-2 text-muted-foreground">{appointment.type}</span>
              </div>
            </div>
            {fullView && (
              <Button variant="outline" size="sm">
                Reschedule
              </Button>
            )}
          </div>
        ))}
      </div>
      {!fullView && (
        <Button variant="outline" className="mt-4 w-full text-medical-blue hover:text-medical-green">
          See All Appointments
        </Button>
      )}
    </Card>
  );
};
