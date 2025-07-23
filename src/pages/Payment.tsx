import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Shield, Calendar, DollarSign, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const { toast } = useToast();

  const invoice = {
    number: "INV-2024-001",
    date: "December 10, 2024",
    dueDate: "December 25, 2024",
    lawyer: "Adebayo Okafor",
    firm: "Okafor & Associates",
    case: "Property Dispute - Lagos State",
    services: [
      { description: "Case submission fee", amount: 18000 },
      { description: "Platform processing", amount: 2000 },
    ],
    subtotal: 20000,
    tax: 0, // No tax for initial submission
    total: 20000
  };

  const paymentHistory = [
    { date: "Nov 15, 2024", amount: 15000, description: "Previous case submission", status: "paid" },
    { date: "Oct 22, 2024", amount: 18000, description: "Family law case", status: "paid" },
    { date: "Sep 30, 2024", amount: 20000, description: "Contract dispute case", status: "paid" },
  ];

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Payment Successful!",
      description: `Payment of ₦${invoice.total.toLocaleString()} has been processed successfully.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-8">Payment Center</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Invoice Details */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-5 w-5" />
                        <span>Invoice {invoice.number}</span>
                      </CardTitle>
                      <CardDescription>
                        From {invoice.lawyer}, {invoice.firm}
                      </CardDescription>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800">Due</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Invoice Date</p>
                      <p className="font-medium">{invoice.date}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Due Date</p>
                      <p className="font-medium">{invoice.dueDate}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground text-sm">Case</p>
                    <p className="font-medium">{invoice.case}</p>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h4 className="font-medium">Fees</h4>
                    {invoice.services.map((service, index) => (
                      <div key={index} className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{service.description}</p>
                        </div>
                        <p className="font-medium">₦{service.amount.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₦{invoice.subtotal.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total (NGN)</span>
                      <span>₦{invoice.total.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Previous payments for this case</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentHistory.map((payment, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">₦{payment.amount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{payment.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800">Paid</Badge>
                          <p className="text-sm text-muted-foreground mt-1">{payment.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="h-5 w-5" />
                    <span>Payment Details</span>
                  </CardTitle>
                  <CardDescription>
                    Complete your payment securely
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePayment} className="space-y-6">
                    {/* Payment Amount */}
                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium">Amount Due</span>
                        <span className="text-2xl font-bold text-primary">
                          ₦{invoice.total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-2">
                      <Label>Payment Method</Label>
                      <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="card">Credit/Debit Card</SelectItem>
                          <SelectItem value="bank">Bank Transfer</SelectItem>
                          <SelectItem value="mobile">Mobile Money (MTN, Airtel, Glo)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Card Details */}
                    {paymentMethod === "card" && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="card-number">Card Number</Label>
                          <Input
                            id="card-number"
                            placeholder="1234 5678 9012 3456"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input
                              id="expiry"
                              placeholder="MM/YY"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              placeholder="123"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cardholder">Cardholder Name</Label>
                          <Input
                            id="cardholder"
                            placeholder="John Doe"
                            required
                          />
                        </div>
                      </div>
                    )}

                    {/* Bank Transfer */}
                    {paymentMethod === "bank" && (
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2">Bank Transfer Details</h4>
                        <div className="space-y-1 text-sm">
                          <p><strong>Bank:</strong> First Bank Nigeria</p>
                          <p><strong>Account Name:</strong> LexConnect Nigeria Ltd</p>
                          <p><strong>Account Number:</strong> 3085623147</p>
                          <p><strong>Sort Code:</strong> 011151003</p>
                          <p><strong>Reference:</strong> {invoice.number}</p>
                        </div>
                      </div>
                    )}

                    {/* Mobile Money Payment */}
                    {paymentMethod === "mobile" && (
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2">Mobile Money Payment</h4>
                        <div className="space-y-1 text-sm">
                          <p><strong>MTN Mobile Money:</strong> *170*3*Amount*AccountNumber#</p>
                          <p><strong>Airtel Money:</strong> *432*1*Amount*AccountNumber#</p>
                          <p><strong>Glo Mobile Money:</strong> *777*Amount*AccountNumber#</p>
                          <p><strong>Merchant Code:</strong> LEXCON001</p>
                          <p>Use invoice number as reference: <strong>{invoice.number}</strong></p>
                        </div>
                      </div>
                    )}

                    {/* Security Notice */}
                    <div className="flex items-start space-x-2 p-3 bg-muted/30 rounded-lg">
                      <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">Secure Payment</p>
                        <p className="text-muted-foreground">
                          Your payment information is encrypted and secure. We use bank-level security.
                        </p>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" size="lg">
                      {paymentMethod === "card" ? (
                        <>
                          <CreditCard className="h-4 w-4 mr-2" />
                          Pay ₦{invoice.total.toLocaleString()}
                        </>
                      ) : paymentMethod === "bank" ? (
                        "Confirm Bank Transfer"
                      ) : (
                        "Confirm Mobile Money Payment"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;