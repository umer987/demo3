import { motion } from "framer-motion";
import { MessageSquare, Users, BookOpen, FileText, Settings, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    { label: "Saved Chats", value: "12", icon: MessageSquare },
    { label: "Saved Lawyers", value: "5", icon: Users },
    { label: "Bookmarked Laws", value: "8", icon: BookOpen },
    { label: "Templates Used", value: "3", icon: FileText },
  ];

  const recentChats = [
    { id: "1", title: "Property Dispute Query", date: "2 hours ago" },
    { id: "2", title: "Family Law Question", date: "Yesterday" },
    { id: "3", title: "Business Registration", date: "3 days ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome Back, User</h1>
              <p className="text-lg text-muted-foreground">
                Manage your legal queries and saved items
              </p>
            </div>
            <Link to="/settings">
              <Button variant="outline" className="rounded-xl">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className="h-8 w-8 text-primary" />
                    <span className="text-3xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Chats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 border border-border">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Recent Chats</h2>
                  <Link to="/chatbot">
                    <Button variant="ghost" size="sm" className="text-primary">
                      View All
                    </Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {recentChats.map((chat) => (
                    <div
                      key={chat.id}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{chat.title}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {chat.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 border border-border">
                <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <Link to="/chatbot">
                    <Button className="btn-primary w-full rounded-xl justify-start">
                      <MessageSquare className="h-5 w-5 mr-3" />
                      Start New Chat
                    </Button>
                  </Link>
                  <Link to="/find-lawyer">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start hover:bg-accent"
                    >
                      <Users className="h-5 w-5 mr-3" />
                      Find a Lawyer
                    </Button>
                  </Link>
                  <Link to="/law-library">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl justify-start hover:bg-accent"
                    >
                      <BookOpen className="h-5 w-5 mr-3" />
                      Browse Law Library
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
