import { useState } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, ChevronRight, Volume2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

interface LawCategory {
  id: string;
  title: string;
  description: string;
  lawCount: number;
}

const LawLibrary = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const categories: LawCategory[] = [
    {
      id: "ppc",
      title: "Pakistan Penal Code (PPC)",
      description: "Criminal laws and offenses defined under PPC 1860",
      lawCount: 511,
    },
    {
      id: "crpc",
      title: "Criminal Procedure Code (CrPC)",
      description: "Procedure for administration of criminal law",
      lawCount: 565,
    },
    {
      id: "constitution",
      title: "Constitution of Pakistan",
      description: "Fundamental rights and state principles",
      lawCount: 280,
    },
    {
      id: "cyber",
      title: "Cyber Crime Laws",
      description: "Prevention of Electronic Crimes Act 2016",
      lawCount: 48,
    },
    {
      id: "family",
      title: "Family Laws",
      description: "Marriage, divorce, and custody laws",
      lawCount: 125,
    },
    {
      id: "property",
      title: "Property Laws",
      description: "Land revenue and transfer of property",
      lawCount: 89,
    },
  ];

  const filteredCategories = categories.filter(
    (category) =>
      searchQuery === "" ||
      category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAISummary = (categoryTitle: string) => {
    toast({
      title: "AI Summary",
      description: `Generating AI-powered summary for ${categoryTitle}...`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Pakistan Law Library</h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive access to Pakistan's legal codes with AI-powered explanations
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-card rounded-2xl shadow-sm border border-border p-6 mb-8">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search laws, acts, or sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-clean pl-10"
                />
              </div>
              <Button className="btn-primary rounded-xl px-6">Search</Button>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/law/${category.id}`}>
                  <Card className="p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full border border-border">
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">
                        {category.lawCount} laws
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{category.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAISummary(category.title);
                        }}
                        className="text-primary hover:text-primary hover:bg-accent"
                      >
                        <Volume2 className="h-4 w-4 mr-2" />
                        AI Summary
                      </Button>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No laws found matching your search. Try different keywords.
              </p>
            </div>
          )}

          {/* Quick Access */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 bg-muted/30 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-semibold mb-4">Recently Accessed Laws</h2>
            <div className="space-y-3">
              {[
                "Section 302 - Punishment for Murder (PPC)",
                "Article 25 - Equality of Citizens (Constitution)",
                "Section 3 - Unauthorized Access (PECA)",
              ].map((law, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-card rounded-xl hover:shadow-sm transition-shadow cursor-pointer"
                >
                  <span className="text-sm font-medium">{law}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default LawLibrary;
