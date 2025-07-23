import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Users, FileText, AlertTriangle, CreditCard, Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [newCategory, setNewCategory] = useState("");
  const [newCategoryDescription, setNewCategoryDescription] = useState("");

  // Mock data
  const submittedCases = [
    { id: "CASE001", client: "Adebayo Johnson", lawyer: "Sarah Okafor", category: "Contract Dispute", amount: "₦18,000", status: "Active", date: "2024-01-15" },
    { id: "CASE002", client: "Fatima Ahmed", lawyer: "Pending Assignment", category: "Family Law", amount: "₦15,000", status: "Pending", date: "2024-01-14" },
    { id: "CASE003", client: "Chidi Okonkwo", lawyer: "Michael Eze", category: "Property Dispute", amount: "₦20,000", status: "Completed", date: "2024-01-12" },
  ];

  const registeredUsers = [
    { id: "USR001", name: "Sarah Okafor", type: "Lawyer", location: "Lagos", status: "Verified", joinDate: "2023-12-01" },
    { id: "USR002", name: "Adebayo Johnson", type: "Client", location: "Abuja", status: "Active", joinDate: "2024-01-10" },
    { id: "USR003", name: "Michael Eze", type: "Lawyer", location: "Port Harcourt", status: "Pending", joinDate: "2024-01-08" },
  ];

  const flaggedCases = [
    { id: "CASE004", reason: "Suspicious payment activity", client: "Unknown User", severity: "High", date: "2024-01-15" },
    { id: "CASE005", reason: "Incomplete documentation", client: "John Doe", severity: "Medium", date: "2024-01-14" },
  ];

  const paymentReports = [
    { month: "January 2024", totalCases: 45, totalRevenue: "₦765,000", successRate: "96%" },
    { month: "December 2023", totalCases: 52, totalRevenue: "₦884,000", successRate: "98%" },
    { month: "November 2023", totalCases: 38, totalRevenue: "₦646,000", successRate: "95%" },
  ];

  const [legalCategories, setLegalCategories] = useState([
    { id: 1, name: "Contract Dispute", description: "Issues related to business and personal contracts" },
    { id: 2, name: "Family Law", description: "Divorce, custody, and family-related legal matters" },
    { id: 3, name: "Property Dispute", description: "Land, real estate, and property ownership issues" },
    { id: 4, name: "Criminal Defense", description: "Criminal charges and legal defense" },
    { id: 5, name: "Corporate Law", description: "Business formation, compliance, and corporate matters" },
  ]);

  const handleAddCategory = () => {
    if (newCategory.trim() && newCategoryDescription.trim()) {
      const newCat = {
        id: Date.now(),
        name: newCategory,
        description: newCategoryDescription
      };
      setLegalCategories([...legalCategories, newCat]);
      setNewCategory("");
      setNewCategoryDescription("");
      toast({
        title: "Category Added",
        description: "New legal category has been successfully added.",
      });
    }
  };

  const handleRemoveCategory = (id: number) => {
    setLegalCategories(legalCategories.filter(cat => cat.id !== id));
    toast({
      title: "Category Removed",
      description: "Legal category has been successfully removed.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage LexConnect platform operations</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">135</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,341</div>
              <p className="text-xs text-muted-foreground">+8% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Flagged Cases</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="text-xs text-muted-foreground">-2 from last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₦765K</div>
              <p className="text-xs text-muted-foreground">+15% from last month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="cases" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="cases">Submitted Cases</TabsTrigger>
            <TabsTrigger value="users">Manage Users</TabsTrigger>
            <TabsTrigger value="flagged">Flagged Cases</TabsTrigger>
            <TabsTrigger value="payments">Payment Reports</TabsTrigger>
            <TabsTrigger value="categories">Legal Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="cases">
            <Card>
              <CardHeader>
                <CardTitle>Submitted Cases</CardTitle>
                <CardDescription>View and manage all submitted legal cases</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Case ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Assigned Lawyer</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submittedCases.map((case_) => (
                      <TableRow key={case_.id}>
                        <TableCell className="font-medium">{case_.id}</TableCell>
                        <TableCell>{case_.client}</TableCell>
                        <TableCell>{case_.lawyer}</TableCell>
                        <TableCell>{case_.category}</TableCell>
                        <TableCell>{case_.amount}</TableCell>
                        <TableCell>
                          <Badge variant={case_.status === "Active" ? "default" : case_.status === "Pending" ? "secondary" : "outline"}>
                            {case_.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{case_.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Registered Users</CardTitle>
                <CardDescription>Manage lawyers and clients on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Join Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registeredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.id}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.type}</TableCell>
                        <TableCell>{user.location}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Verified" ? "default" : user.status === "Active" ? "secondary" : "outline"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.joinDate}</TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flagged">
            <Card>
              <CardHeader>
                <CardTitle>Flagged Cases</CardTitle>
                <CardDescription>Review and moderate cases flagged for review</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Case ID</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {flaggedCases.map((case_) => (
                      <TableRow key={case_.id}>
                        <TableCell className="font-medium">{case_.id}</TableCell>
                        <TableCell>{case_.reason}</TableCell>
                        <TableCell>{case_.client}</TableCell>
                        <TableCell>
                          <Badge variant={case_.severity === "High" ? "destructive" : "secondary"}>
                            {case_.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>{case_.date}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">Approve</Button>
                            <Button size="sm" variant="destructive">Reject</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Payment Reports</CardTitle>
                <CardDescription>Monthly payment analytics and revenue reports</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Total Cases</TableHead>
                      <TableHead>Total Revenue</TableHead>
                      <TableHead>Success Rate</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paymentReports.map((report) => (
                      <TableRow key={report.month}>
                        <TableCell className="font-medium">{report.month}</TableCell>
                        <TableCell>{report.totalCases}</TableCell>
                        <TableCell>{report.totalRevenue}</TableCell>
                        <TableCell>
                          <Badge variant="default">{report.successRate}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories">
            <Card>
              <CardHeader>
                <CardTitle>Legal Categories</CardTitle>
                <CardDescription>Manage legal case categories and practice areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Category
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Legal Category</DialogTitle>
                        <DialogDescription>
                          Create a new category for legal cases
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="category-name">Category Name</Label>
                          <Input
                            id="category-name"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            placeholder="e.g., Employment Law"
                          />
                        </div>
                        <div>
                          <Label htmlFor="category-description">Description</Label>
                          <Textarea
                            id="category-description"
                            value={newCategoryDescription}
                            onChange={(e) => setNewCategoryDescription(e.target.value)}
                            placeholder="Brief description of this legal category"
                          />
                        </div>
                        <Button onClick={handleAddCategory} className="w-full">
                          Add Category
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Category Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {legalCategories.map((category) => (
                        <TableRow key={category.id}>
                          <TableCell className="font-medium">{category.name}</TableCell>
                          <TableCell>{category.description}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={() => handleRemoveCategory(category.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;