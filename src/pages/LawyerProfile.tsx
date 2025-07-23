import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  Award, 
  GraduationCap, 
  Calendar,
  MessageCircle,
  DollarSign
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";

const LawyerProfile = () => {
  const lawyer = {
    name: "Sarah Johnson",
    title: "Senior Partner",
    firm: "Johnson & Associates",
    location: "New York, NY",
    phone: "(555) 123-4567",
    email: "sarah.johnson@example.com",
    rating: 4.9,
    reviews: 24,
    experience: "15 years",
    specializations: ["Corporate Law", "Contract Disputes", "Business Litigation", "Mergers & Acquisitions"],
    education: [
      "Harvard Law School, J.D., 2009",
      "Yale University, B.A. Political Science, 2006"
    ],
    certifications: [
      "New York State Bar",
      "American Bar Association",
      "Corporate Law Specialist"
    ],
    hourlyRate: "$450",
    languages: ["English", "Spanish", "French"],
    bio: "Sarah Johnson is a highly experienced corporate attorney with over 15 years of practice in business law, contract disputes, and mergers & acquisitions. She has successfully represented Fortune 500 companies and emerging startups alike, bringing a unique perspective to complex legal challenges."
  };

  const testimonials = [
    {
      client: "John Smith",
      company: "Tech Corp",
      text: "Sarah provided exceptional legal guidance during our company acquisition. Her attention to detail and strategic thinking were invaluable.",
      rating: 5
    },
    {
      client: "Maria Garcia",
      company: "Startup Inc",
      text: "Professional, responsive, and incredibly knowledgeable. Sarah helped us navigate complex regulatory requirements with ease.",
      rating: 5
    }
  ];

  const recentCases = [
    { title: "M&A Transaction - $50M", outcome: "Successful", year: "2024" },
    { title: "Contract Dispute Resolution", outcome: "Favorable Settlement", year: "2024" },
    { title: "Corporate Restructuring", outcome: "Completed", year: "2023" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
                <Avatar className="h-32 w-32">
                  <AvatarFallback className="text-2xl">SJ</AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground">{lawyer.name}</h1>
                  <p className="text-xl text-muted-foreground">{lawyer.title}</p>
                  <p className="text-lg text-primary font-medium">{lawyer.firm}</p>
                  
                  <div className="flex items-center space-x-4 mt-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{lawyer.rating}</span>
                      <span className="text-muted-foreground">({lawyer.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{lawyer.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {lawyer.specializations.map((spec) => (
                      <Badge key={spec} variant="secondary">{spec}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col space-y-3">
                  <Button className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Lawyer
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{lawyer.bio}</p>
              </CardContent>
            </Card>

            {/* Education & Certifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>Education & Certifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Education</h4>
                  <ul className="space-y-1">
                    {lawyer.education.map((edu, index) => (
                      <li key={index} className="text-muted-foreground">{edu}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {lawyer.certifications.map((cert) => (
                      <Badge key={cert} variant="outline">
                        <Award className="h-3 w-3 mr-1" />
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Cases */}
            <Card>
              <CardHeader>
                <CardTitle>Notable Cases</CardTitle>
                <CardDescription>Recent successful representations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentCases.map((caseItem, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{caseItem.title}</h4>
                        <p className="text-sm text-muted-foreground">Outcome: {caseItem.outcome}</p>
                      </div>
                      <Badge variant="outline">{caseItem.year}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Client Testimonials */}
            <Card>
              <CardHeader>
                <CardTitle>Client Testimonials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-2">"{testimonial.text}"</p>
                      <p className="font-medium">{testimonial.client}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{lawyer.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{lawyer.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{lawyer.location}</span>
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Pricing</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{lawyer.hourlyRate}</div>
                  <p className="text-muted-foreground">per hour</p>
                  <Button className="w-full mt-4" asChild>
                    <Link to="/payment">Request Quote</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Experience</span>
                  <span className="font-medium">{lawyer.experience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cases Won</span>
                  <span className="font-medium">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Time</span>
                  <span className="font-medium">&lt; 2 hours</span>
                </div>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardHeader>
                <CardTitle>Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {lawyer.languages.map((language) => (
                    <Badge key={language} variant="outline">{language}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerProfile;