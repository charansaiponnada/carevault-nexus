
import { Activity, Calendar, FileMedical, FileText } from "lucide-react";

type ActivityItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: "appointment" | "record" | "medication" | "claim";
};

export const RecentActivity = () => {
  const activities: ActivityItem[] = [
    {
      id: "act1",
      title: "Appointment Scheduled",
      description: "Checkup with Dr. Smith",
      date: "Jun 15, 2025",
      icon: "appointment",
    },
    {
      id: "act2",
      title: "Medical Record Updated",
      description: "Blood test results added",
      date: "Jun 10, 2025",
      icon: "record",
    },
    {
      id: "act3",
      title: "Medication Refilled",
      description: "Insulin prescription",
      date: "Jun 5, 2025",
      icon: "medication",
    },
    {
      id: "act4",
      title: "Insurance Claim Filed",
      description: "For hospital visit on May 28",
      date: "Jun 1, 2025",
      icon: "claim",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "appointment":
        return <Calendar className="h-5 w-5 text-blue-500" />;
      case "record":
        return <FileText className="h-5 w-5 text-green-500" />;
      case "medication":
        return <FileMedical className="h-5 w-5 text-red-500" />;
      case "claim":
        return <Activity className="h-5 w-5 text-purple-500" />;
      default:
        return <Activity className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start space-x-4 border-b pb-4">
          <div className="bg-muted rounded-full p-2">
            {getIcon(activity.icon)}
          </div>
          <div className="space-y-1">
            <p className="font-medium">{activity.title}</p>
            <p className="text-sm text-muted-foreground">{activity.description}</p>
            <p className="text-xs text-muted-foreground">{activity.date}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
