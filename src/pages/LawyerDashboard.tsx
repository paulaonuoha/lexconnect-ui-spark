import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Users, FileText, Calendar, DollarSign, Clock, CheckCircle, AlertCircle, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

const LawyerDashboard = () => {
  const cases = [
    {
      id: 1,
      title: "Contract Dispute - ABC Corp",
      client: "John Doe",
      status: "active",
      priority: "high",
      lastUpdate: "Today",
      deadline: "Dec 15, 2024",
    },
    {
      id: 2,
      title: "Employment Issue - Tech Startup",
      client: "Jane Smith",
      status: "review",
      priority: "medium",
      lastUpdate: "Yesterday",
      deadline: "Dec 20, 2024",
    },
    {
      id: 3,
      title: "Personal Injury Settlement",
      client: "Robert Johnson",
      status: "negotiation",
      priority: "high",
      lastUpdate: "2 days ago",
      deadline: "Jan 10, 2025",
    },
  ];

  const recentClients = [
    { name: "John Doe", lastContact: "Today", case: "Contract Dispute" },
    { name: "Jane Smith", lastContact: "Yesterday", case: "Employment Issue" },
    { name: "Robert Johnson", lastContact: "2 days ago", case: "Personal Injury" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-100 text-blue-800";
      case "review":
        return "bg-yellow-100 text-yellow-800";
      case "negotiation":
        return "bg-orange-100 text-orange-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Lawyer Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Sarah Johnson</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" asChild>
              <Link to="/lawyer-profile">Edit Profile</Link>
            </Button>
            <Button asChild>
              <Link to="/calendar">Schedule</Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                +2 new this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28</div>
              <p className="text-xs text-muted-foreground">
                +4 this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,230</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.9</div>
              <p className="text-xs text-muted-foreground">
                Based on 24 reviews
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Cases */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Active Cases</h2>
            <div className="space-y-4">
              {cases.map((case_) => (
                <Card key={case_.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{case_.title}</CardTitle>
                        <CardDescription>Client: {case_.client}</CardDescription>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Badge className={getStatusColor(case_.status)}>
                          {case_.status}
                        </Badge>
                        <Badge className={getPriorityColor(case_.priority)}>
                          {case_.priority} priority
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Last Update</p>
                        <p className="font-medium">{case_.lastUpdate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Deadline</p>
                        <p className="font-medium">{case_.deadline}</p>
                      </div>
                    </div>
                    <div className="flex justify-end mt-4 space-x-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button size="sm">
                        Update
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Today's Schedule</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Client Meeting</p>
                    <p className="text-sm text-muted-foreground">John Doe</p>
                  </div>
                  <p className="text-sm">2:00 PM</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Court Hearing</p>
                    <p className="text-sm text-muted-foreground">ABC Corp Case</p>
                  </div>
                  <p className="text-sm">4:30 PM</p>
                </div>
                <Button variant="outline" className="w-full">
                  View Full Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Recent Clients */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Recent Clients</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentClients.map((client, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.case}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{client.lastContact}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  View All Clients
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" variant="outline">
                  Create New Case
                </Button>
                <Button className="w-full" variant="outline">
                  Send Invoice
                </Button>
                <Button className="w-full" variant="outline">
                  Schedule Meeting
                </Button>
                <Button className="w-full" variant="outline">
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;