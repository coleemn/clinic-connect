import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Clock, Users, HeartPulse, Mail, Phone, MapPin } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-hero-start to-hero-end text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Healthcare at Your Fingertips</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book appointments, find the right doctor, and manage your health seamlessly.
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center text-foreground">About MediConnect</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-muted-foreground mb-4">
                  MediConnect is a modern online clinic appointment system that allows patients to 
                  schedule appointments easily and ensures they are directed to the right specialist 
                  by our experienced physicians.
                </p>
                <p className="text-muted-foreground">
                  We combine cutting-edge technology with compassionate care to provide you with the 
                  best healthcare experience. Our platform connects you with qualified medical 
                  professionals and streamlines your healthcare journey.
                </p>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern Healthcare" 
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=400&q=80" 
                  alt="Fast Booking" 
                  className="rounded-lg mb-4 w-full h-48 object-cover"
                />
                <Clock className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2 text-card-foreground">Fast Booking</h3>
                <p className="text-muted-foreground">
                  Schedule appointments with top doctors quickly and easily, no waiting in queues.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=400&q=80" 
                  alt="Physician Consultation" 
                  className="rounded-lg mb-4 w-full h-48 object-cover"
                />
                <Users className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2 text-card-foreground">Physician Triage</h3>
                <p className="text-muted-foreground">
                  Our physicians review your symptoms and direct you to the right specialist.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=400&q=80" 
                  alt="24/7 Support" 
                  className="rounded-lg mb-4 w-full h-48 object-cover"
                />
                <HeartPulse className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2 text-card-foreground">24/7 Support</h3>
                <p className="text-muted-foreground">
                  Access your appointments and get guidance anytime, anywhere.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Contact Us</h2>
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <a href="mailto:support@mediconnect.com" className="text-primary hover:underline">
                  support@mediconnect.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Phone</p>
                <a href="tel:+254700123456" className="text-primary hover:underline">
                  +254 700 123 456
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold text-foreground">Location</p>
                <p className="text-muted-foreground">Nairobi, Kenya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 MediConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
