import { CheckCircle2, UserCheck, Calendar, FileCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const VotingGuide = () => {
  return (
    <section id="voting" className="py-20">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Complete Voting Guide</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about voting in Kenya
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="eligibility" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
              <TabsTrigger value="registration">Registration</TabsTrigger>
              <TabsTrigger value="election-day">Election Day</TabsTrigger>
              <TabsTrigger value="positions">Positions</TabsTrigger>
            </TabsList>

            <TabsContent value="eligibility" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="h-6 w-6 text-primary" />
                    Who Can Vote?
                  </CardTitle>
                  <CardDescription>According to Article 83 of the Constitution of Kenya</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Kenyan Citizen</p>
                      <p className="text-sm text-muted-foreground">You must be a citizen of Kenya</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">18 Years or Older</p>
                      <p className="text-sm text-muted-foreground">You must have reached the age of 18</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Valid ID or Passport</p>
                      <p className="text-sm text-muted-foreground">Possess a national ID card or Kenyan passport</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Registered Voter</p>
                      <p className="text-sm text-muted-foreground">Must be registered in a specific polling station</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-secondary/10 rounded-lg border-l-4 border-secondary">
                    <p className="text-sm">
                      <strong>Note:</strong> A person declared of unsound mind or convicted of an election offense may be disqualified.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="registration" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheck className="h-6 w-6 text-primary" />
                    How to Register as a Voter
                  </CardTitle>
                  <CardDescription>Managed by IEBC under the Elections Act, 2011</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        1
                      </div>
                      <div>
                        <p className="font-medium">Visit IEBC Registration Centre</p>
                        <p className="text-sm text-muted-foreground">
                          Present yourself with your original ID or Kenyan passport
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        2
                      </div>
                      <div>
                        <p className="font-medium">Biometric Capture</p>
                        <p className="text-sm text-muted-foreground">
                          Your fingerprints and photo will be captured
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        3
                      </div>
                      <div>
                        <p className="font-medium">Registration</p>
                        <p className="text-sm text-muted-foreground">
                          Your information is entered into the Register of Voters
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        4
                      </div>
                      <div>
                        <p className="font-medium">Receive Voter's Slip</p>
                        <p className="text-sm text-muted-foreground">
                          You'll receive a slip showing your polling station
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                    <p className="font-medium mb-2">Verify Your Registration</p>
                    <p className="text-sm text-muted-foreground mb-2">
                      Check if you're registered at the IEBC voter verification portal
                    </p>
                    <a 
                      href="https://verify.iebc.or.ke/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      verify.iebc.or.ke
                    </a>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="election-day" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    General Election Day
                  </CardTitle>
                  <CardDescription>Understanding Kenya's election process</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="font-medium mb-1">When are elections held?</p>
                    <p className="text-sm text-muted-foreground">
                      General elections in Kenya are held every five years on the second Tuesday of August, 
                      as per Article 101 of the Constitution.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Election Results Process</h4>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-lg">
                        <p className="font-medium text-sm">1. Polling Station</p>
                        <p className="text-sm text-muted-foreground">
                          Votes counted immediately after polls close, witnessed by party agents
                        </p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="font-medium text-sm">2. Ward Level</p>
                        <p className="text-sm text-muted-foreground">
                          MCA results declared at ward level
                        </p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="font-medium text-sm">3. Constituency Level</p>
                        <p className="text-sm text-muted-foreground">
                          MP and Women Representative results tallied
                        </p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="font-medium text-sm">4. County Level</p>
                        <p className="text-sm text-muted-foreground">
                          Senate and Governor results declared
                        </p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="font-medium text-sm">5. National Level</p>
                        <p className="text-sm text-muted-foreground">
                          Presidential results announced at Bomas of Kenya by IEBC Chairperson
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="positions" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Six Elective Positions</CardTitle>
                  <CardDescription>Leaders you elect and their roles</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-primary">National Level</h4>
                    
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">President</h5>
                        <p className="text-sm text-muted-foreground">
                          Head of State and Government. Leads the Executive branch, appoints key officials, 
                          represents Kenya internationally, and upholds the Constitution.
                        </p>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">Member of Parliament (MP)</h5>
                        <p className="text-sm text-muted-foreground">
                          Represents your constituency. Creates and amends laws, reviews budgets, 
                          oversees government spending, and supports local development.
                        </p>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">Senator</h5>
                        <p className="text-sm text-muted-foreground">
                          Represents your county. Makes county-related laws, allocates revenue to counties, 
                          and oversees impeachment cases.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-secondary">County Level</h4>
                    
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">Governor</h5>
                        <p className="text-sm text-muted-foreground">
                          Leads county government, implements policies, oversees administration, 
                          and approves county laws and budgets.
                        </p>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">Women Representative</h5>
                        <p className="text-sm text-muted-foreground">
                          Champions women's rights in the National Assembly. Makes laws, 
                          oversees spending, and addresses issues affecting women and girls.
                        </p>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h5 className="font-semibold mb-2">Member of County Assembly (MCA)</h5>
                        <p className="text-sm text-muted-foreground">
                          Represents your ward. Makes county laws and budgets, oversees county leadership, 
                          and promotes public participation.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default VotingGuide;
