import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualifications: string;
  experience_years: number;
  availability: string;
  image_url: string;
}

const Doctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .order("name");

    if (error) {
      toast.error("Failed to load doctors");
    } else {
      setDoctors(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-12 text-foreground">Our Doctors & Specialists</h1>
        
        {loading ? (
          <div className="text-center text-muted-foreground">Loading doctors...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <img 
                    src={doctor.image_url || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"} 
                    alt={doctor.name}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2 text-card-foreground">{doctor.name}</h3>
                  <Badge className="mb-3 bg-primary text-primary-foreground">{doctor.specialization}</Badge>
                  <p className="text-sm text-muted-foreground mb-2">{doctor.qualifications}</p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="font-semibold">Experience:</span> {doctor.experience_years} years
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold">Available:</span> {doctor.availability}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
