import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Filter, Phone, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  city: string;
  experience: number;
  rating: number;
  fee: string;
  description: string;
  email: string;
  phone: string;
}

const FindLawyer = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("");

  const lawyers: Lawyer[] = [
    {
      id: "1",
      name: "Advocate Aisha Khan",
      specialization: "Family Law",
      city: "Islamabad",
      experience: 12,
      rating: 4.8,
      fee: "PKR 5,000 - 10,000",
      description: "Experienced family law attorney specializing in custody and divorce cases.",
      email: "aisha.khan@example.com",
      phone: "+92 300 1234567",
    },
    {
      id: "2",
      name: "Advocate Muhammad Ali",
      specialization: "Criminal Law",
      city: "Lahore",
      experience: 15,
      rating: 4.9,
      fee: "PKR 8,000 - 15,000",
      description: "Senior criminal defense lawyer with excellent track record.",
      email: "m.ali@example.com",
      phone: "+92 301 2345678",
    },
    {
      id: "3",
      name: "Advocate Sara Ahmed",
      specialization: "Corporate Law",
      city: "Karachi",
      experience: 10,
      rating: 4.7,
      fee: "PKR 10,000 - 20,000",
      description: "Corporate and business law expert helping startups and enterprises.",
      email: "sara.ahmed@example.com",
      phone: "+92 302 3456789",
    },
    {
      id: "4",
      name: "Advocate Hassan Raza",
      specialization: "Property Law",
      city: "Islamabad",
      experience: 8,
      rating: 4.6,
      fee: "PKR 6,000 - 12,000",
      description: "Property and real estate law specialist with deep knowledge of land records.",
      email: "hassan.raza@example.com",
      phone: "+92 303 4567890",
    },
  ];

  const handleBookConsultation = (lawyer: Lawyer) => {
    toast({
      title: "Booking Request Sent",
      description: `Your consultation request with ${lawyer.name} has been sent. They will contact you soon.`,
    });
  };

  const filteredLawyers = lawyers.filter((lawyer) => {
    const matchesSearch =
      searchQuery === "" ||
      lawyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lawyer.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === "" || lawyer.city === selectedCity;
    const matchesSpecialization =
      selectedSpecialization === "" || lawyer.specialization === selectedSpecialization;

    return matchesSearch && matchesCity && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Find a Lawyer</h1>
            <p className="text-lg text-muted-foreground">
              Connect with qualified legal professionals across Pakistan
            </p>
          </div>

          {/* Search & Filters */}
          <div className="bg-card rounded-2xl shadow-sm border border-border p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or specialization..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-clean pl-10"
                  />
                </div>
              </div>

              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="input-clean">
                  <SelectValue placeholder="Select City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  <SelectItem value="Islamabad">Islamabad</SelectItem>
                  <SelectItem value="Karachi">Karachi</SelectItem>
                  <SelectItem value="Lahore">Lahore</SelectItem>
                  <SelectItem value="Peshawar">Peshawar</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="input-clean">
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="Family Law">Family Law</SelectItem>
                  <SelectItem value="Criminal Law">Criminal Law</SelectItem>
                  <SelectItem value="Corporate Law">Corporate Law</SelectItem>
                  <SelectItem value="Property Law">Property Law</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Lawyers Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredLawyers.map((lawyer, index) => (
              <motion.div
                key={lawyer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-semibold text-primary">
                        {lawyer.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{lawyer.name}</h3>
                      <p className="text-sm text-primary font-medium">{lawyer.specialization}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {lawyer.city}
                        </span>
                        <span>{lawyer.experience} years exp.</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-accent rounded-lg px-3 py-1">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="font-semibold text-sm">{lawyer.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{lawyer.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Consultation Fee</p>
                    <p className="font-semibold">{lawyer.fee}</p>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="btn-primary rounded-xl">View Details</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{lawyer.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Specialization
                          </p>
                          <p className="text-primary font-semibold">{lawyer.specialization}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">About</p>
                          <p className="text-sm">{lawyer.description}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">
                              Experience
                            </p>
                            <p className="text-sm">{lawyer.experience} years</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Rating</p>
                            <p className="text-sm flex items-center gap-1">
                              <Star className="h-3 w-3 text-primary fill-primary" />
                              {lawyer.rating}
                            </p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Contact</p>
                          <div className="space-y-2 mt-2">
                            <p className="text-sm flex items-center gap-2">
                              <Mail className="h-4 w-4 text-primary" />
                              {lawyer.email}
                            </p>
                            <p className="text-sm flex items-center gap-2">
                              <Phone className="h-4 w-4 text-primary" />
                              {lawyer.phone}
                            </p>
                          </div>
                        </div>
                        <Button
                          className="btn-primary w-full rounded-xl"
                          onClick={() => handleBookConsultation(lawyer)}
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Consultation
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredLawyers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No lawyers found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default FindLawyer;
