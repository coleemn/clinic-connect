import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Help = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-12 text-foreground">Physician Help & Triage</h1>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>How Our Triage System Works</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">
                Our physician triage system helps direct you to the right specialist based on your symptoms. 
                When you book an appointment, our medical team reviews your case and ensures you're matched 
                with the most appropriate healthcare provider.
              </p>
              <p>
                This ensures you get the best possible care from specialists who are experts in treating 
                your specific condition.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>How do I book an appointment?</AccordionTrigger>
                  <AccordionContent>
                    Click on "Book Appointment" in the navigation menu, select your preferred doctor, 
                    choose a date and time, and describe your symptoms. You must be logged in to book 
                    an appointment.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                  <AccordionTrigger>How will I know which specialist to see?</AccordionTrigger>
                  <AccordionContent>
                    After you submit your appointment request, our physicians will review your symptoms 
                    and may recommend a different specialist if needed. You'll be notified of any changes 
                    to your appointment.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3">
                  <AccordionTrigger>Can I cancel or reschedule my appointment?</AccordionTrigger>
                  <AccordionContent>
                    Yes! Go to your Dashboard to view all your appointments. You can cancel any pending 
                    appointment from there. To reschedule, cancel the existing appointment and book a 
                    new one.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4">
                  <AccordionTrigger>What should I prepare for my appointment?</AccordionTrigger>
                  <AccordionContent>
                    Have your medical history ready, including any current medications, allergies, and 
                    previous diagnoses. Write down your symptoms and when they started. If you have any 
                    relevant medical documents or test results, bring them along.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5">
                  <AccordionTrigger>Is my medical information secure?</AccordionTrigger>
                  <AccordionContent>
                    Absolutely. We use industry-standard encryption and security measures to protect 
                    your personal and medical information. Your data is stored securely and is only 
                    accessible to authorized medical personnel involved in your care.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emergency Services</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4 font-semibold text-destructive">
                If you are experiencing a medical emergency, please call 999 or go to your nearest 
                emergency room immediately.
              </p>
              <p>
                Our appointment system is for non-emergency medical care. For urgent but non-emergency 
                issues, please call our hotline at +254 700 123 456.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Help;
