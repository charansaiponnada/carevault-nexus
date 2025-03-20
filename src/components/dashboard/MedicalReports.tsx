
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Plus, Download, Share2, Calendar } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Report {
  id: string;
  title: string;
  type: string;
  date: string;
  doctor: string;
  status: "New" | "Reviewed" | "Shared";
}

export const MedicalReports = ({ fullView = false }: { fullView?: boolean }) => {
  const navigate = useNavigate();
  const [reports, setReports] = useState<Report[]>([
    { 
      id: "R100001", 
      title: "Annual Physical Examination", 
      type: "Examination", 
      date: "2024-05-01", 
      doctor: "Dr. Sarah Wilson", 
      status: "New" 
    },
    { 
      id: "R100002", 
      title: "Blood Test Results", 
      type: "Laboratory", 
      date: "2024-05-05", 
      doctor: "Dr. Michael Chen", 
      status: "Reviewed" 
    },
    { 
      id: "R100003", 
      title: "Chest X-Ray", 
      type: "Radiology", 
      date: "2024-05-08", 
      doctor: "Dr. James Rodriguez", 
      status: "Shared" 
    },
    { 
      id: "R100004", 
      title: "Allergy Test Results", 
      type: "Laboratory", 
      date: "2024-04-28", 
      doctor: "Dr. Lisa Johnson", 
      status: "Reviewed" 
    },
    { 
      id: "R100005", 
      title: "Vaccination Record", 
      type: "Preventive Care", 
      date: "2024-04-20", 
      doctor: "Dr. Sarah Wilson", 
      status: "Reviewed" 
    },
  ]);

  const handleViewReport = (reportId: string) => {
    navigate(`/reports/${reportId}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-100 text-blue-800">New</Badge>;
      case "Reviewed":
        return <Badge className="bg-green-100 text-green-800">Reviewed</Badge>;
      case "Shared":
        return <Badge className="bg-purple-100 text-purple-800">Shared</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  const displayedReports = fullView ? reports : reports.slice(0, 3);

  return (
    <Card className={`p-6 hover:shadow-lg transition-shadow ${!fullView ? 'h-full' : ''}`}>
      <CardHeader className="px-0 pt-0">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-medical-blue" />
            <CardTitle className="text-xl font-semibold">Medical Reports</CardTitle>
          </div>
          {!fullView && (
            <Button 
              variant="outline" 
              size="sm" 
              className="text-medical-blue"
              onClick={() => navigate("/reports")}
            >
              View All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-0 pt-0">
        {displayedReports.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="hidden md:table-cell">Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedReports.map((report) => (
                  <TableRow key={report.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewReport(report.id)}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{report.title}</p>
                        <p className="text-xs text-muted-foreground md:hidden">
                          {report.date} • {report.type}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                        {report.date}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{report.type}</TableCell>
                    <TableCell>{getStatusBadge(report.status)}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0" 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Download action
                        }}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Share action
                        }}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-8 border rounded-lg">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
            <h3 className="text-lg font-medium">No Reports Yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              You don't have any medical reports yet
            </p>
            <Button className="bg-medical-blue hover:bg-medical-green">
              <Plus className="mr-2 h-4 w-4" /> Upload Report
            </Button>
          </div>
        )}
        
        {fullView && reports.length > 0 && (
          <div className="flex justify-end mt-6">
            <Button className="bg-medical-blue hover:bg-medical-green">
              <Plus className="mr-2 h-4 w-4" /> Upload New Report
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
