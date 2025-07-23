import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, X, ArrowLeft, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";

const SubmitCase = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files).map(file => file.name);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(prev => prev.filter(file => file !== fileName));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Case Submitted Successfully!",
      description: "Your case has been submitted and we'll match you with qualified lawyers soon.",
    });
    navigate("/client-dashboard");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
            <h2 className="text-2xl font-semibold mb-2">Case Information</h2>
            <p className="text-muted-foreground">Tell us about your legal matter (₦15,000-₦20,000 upfront payment required)</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="case-title">Case Title *</Label>
                <Input
                  id="case-title"
                  placeholder="Brief title for your case"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="case-type">Case Type *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of legal matter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="business">Business & Corporate</SelectItem>
                    <SelectItem value="employment">Employment Law</SelectItem>
                    <SelectItem value="personal-injury">Personal Injury</SelectItem>
                    <SelectItem value="family">Family Law</SelectItem>
                    <SelectItem value="criminal">Criminal Law</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="intellectual-property">Intellectual Property</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="urgency">Urgency Level *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="How urgent is your matter?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - No immediate deadline</SelectItem>
                    <SelectItem value="medium">Medium - Within next month</SelectItem>
                    <SelectItem value="high">High - Within next week</SelectItem>
                    <SelectItem value="urgent">Urgent - Immediate attention needed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Case Details</h2>
              <p className="text-muted-foreground">Provide detailed information about your case</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Case Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your legal matter in detail. Include key facts, timeline, and what outcome you're seeking."
                  className="min-h-[120px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parties">Other Parties Involved</Label>
                <Textarea
                  id="parties"
                  placeholder="List any other parties involved (individuals, companies, organizations)"
                  className="min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline">Important Dates/Timeline</Label>
                <Textarea
                  id="timeline"
                  placeholder="List any important dates, deadlines, or timeline of events"
                  className="min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="What's your budget for legal services?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-500k">Under ₦500,000</SelectItem>
                    <SelectItem value="500k-1m">₦500,000 - ₦1,000,000</SelectItem>
                    <SelectItem value="1m-2m">₦1,000,000 - ₦2,000,000</SelectItem>
                    <SelectItem value="2m-5m">₦2,000,000 - ₦5,000,000</SelectItem>
                    <SelectItem value="5m-10m">₦5,000,000 - ₦10,000,000</SelectItem>
                    <SelectItem value="over-10m">Over ₦10,000,000</SelectItem>
                    <SelectItem value="discuss">Prefer to discuss</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Upload Documents</h2>
              <p className="text-muted-foreground">Upload any relevant documents for your case</p>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">Upload Documents</p>
                  <p className="text-muted-foreground">
                    Drag and drop files here, or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                  </p>
                </div>
                <Input
                  type="file"
                  multiple
                  className="hidden"
                  id="file-upload"
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  Browse Files
                </Button>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <Label>Uploaded Files</Label>
                  <div className="space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{file}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium">Helpful Documents to Include:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Contracts or agreements</li>
                  <li>• Correspondence (emails, letters)</li>
                  <li>• Legal notices or court documents</li>
                  <li>• Photos or evidence</li>
                  <li>• Financial records (if relevant)</li>
                  <li>• Any other supporting documentation</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Contact Preferences</h2>
              <p className="text-muted-foreground">How would you like lawyers to contact you?</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Preferred Contact Methods</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="email" />
                    <Label htmlFor="email">Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="phone" />
                    <Label htmlFor="phone">Phone Call</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="text" />
                    <Label htmlFor="text">Text Message</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">Best Time to Contact</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="When are you usually available?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (8 AM - 12 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                    <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                    <SelectItem value="weekends">Weekends</SelectItem>
                    <SelectItem value="anytime">Anytime</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Preferred Location</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Where would you like to meet?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lawyer-office">Lawyer's Office</SelectItem>
                    <SelectItem value="my-location">My Location</SelectItem>
                    <SelectItem value="virtual">Virtual Meeting</SelectItem>
                    <SelectItem value="phone">Phone Only</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional-notes">Additional Notes</Label>
                <Textarea
                  id="additional-notes"
                  placeholder="Any additional information or specific requirements?"
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold">Submit Your Case</h1>
              <span className="text-muted-foreground">Step {currentStep} of {totalSteps}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card>
            <CardContent className="p-8">
              {renderStep()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {currentStep === totalSteps ? (
                  <Button onClick={handleSubmit}>
                    Submit Case
                  </Button>
                ) : (
                  <Button onClick={handleNext}>
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Help Section */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If you have questions about submitting your case or need assistance, we're here to help.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm">
                  Live Chat
                </Button>
                <Button variant="outline" size="sm">
                  Call Support
                </Button>
                <Button variant="outline" size="sm">
                  Email Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitCase;