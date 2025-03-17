
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StarIcon, Hospital, Heart, Calendar, Activity, BadgeDollarSign, ThumbsUp } from "lucide-react";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface RecommendationProps {
  condition?: string;
}

export function RecommendationSystem({ condition = "General" }: RecommendationProps) {
  // This would ideally come from an API based on patient's condition
  const recommendedInsurance = [
    {
      name: "MedGuard Plus",
      coverage: "Comprehensive coverage for chronic conditions",
      rating: 4.8,
      specialization: condition === "Diabetes" ? "Diabetes Management Program" : "Preventive Care"
    },
    {
      name: "HealthShield Premier",
      coverage: "Low deductibles with specialized care networks",
      rating: 4.7,
      specialization: condition === "Heart Disease" ? "Cardiac Care Program" : "Family Coverage"
    },
    {
      name: "WellCare Elite",
      coverage: "Personalized health coaching and wellness rewards",
      rating: 4.6,
      specialization: condition === "Arthritis" ? "Chronic Pain Management" : "Wellness Programs"
    }
  ];

  const recommendedHospitals = [
    {
      name: "Metro Medical Center",
      specialization: condition === "Diabetes" ? "Endocrinology Excellence" : "General Care",
      rating: 4.9,
      distance: "3.2 miles"
    },
    {
      name: "Community Health Hospital",
      specialization: condition === "Heart Disease" ? "Cardiac Institute" : "Family Medicine",
      rating: 4.7,
      distance: "5.1 miles"
    },
    {
      name: "Riverside Healthcare",
      specialization: condition === "Arthritis" ? "Rheumatology Center" : "Specialized Care",
      rating: 4.8,
      distance: "7.5 miles"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <StarIcon 
            key={i} 
            className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
          />
        ))}
        <span className="ml-2 text-sm font-medium">{rating}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-medical-blue">Personalized Recommendations</h2>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm">
              <ThumbsUp className="mr-2 h-4 w-4" />
              How are these selected?
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Smart Recommendation System</AlertDialogTitle>
              <AlertDialogDescription>
                Our AI-powered recommendation engine analyzes your medical history, current condition, 
                location, and treatment needs to suggest the most suitable insurance plans and healthcare 
                providers for your specific situation.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button>Got it, thanks!</Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <BadgeDollarSign className="mr-2 h-5 w-5 text-medical-blue" />
          Recommended Insurance Plans
          {condition !== "General" && (
            <span className="ml-2 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              Optimized for {condition}
            </span>
          )}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedInsurance.map((plan, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.coverage}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Heart className="h-4 w-4 mr-2 text-medical-blue" />
                    <span className="text-sm">{plan.specialization}</span>
                  </div>
                  <div className="flex items-center">
                    {renderStars(plan.rating)}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm" className="w-full">View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Hospital className="mr-2 h-5 w-5 text-medical-blue" />
          Recommended Hospitals & Clinics
          {condition !== "General" && (
            <span className="ml-2 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              Specialists for {condition}
            </span>
          )}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedHospitals.map((hospital, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{hospital.name}</CardTitle>
                <CardDescription>{hospital.specialization}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Activity className="h-4 w-4 mr-2 text-medical-blue" />
                    <span className="text-sm">{hospital.distance} away</span>
                  </div>
                  <div className="flex items-center">
                    {renderStars(hospital.rating)}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm">View Details</Button>
                <Button size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Appointment
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
