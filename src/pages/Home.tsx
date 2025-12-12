import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Upload, FileText, MessageSquare, MapPin, History, Star, Shield, Zap } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Upload,
      title: "Image Analysis",
      description: "Upload skin images for instant AI-powered disease detection",
      link: "/upload",
    },
    {
      icon: FileText,
      title: "Symptom Checker",
      description: "Describe your symptoms to get preliminary assessments",
      link: "/symptoms",
    },
    {
      icon: MessageSquare,
      title: "AI Chatbot",
      description: "Get answers to your skin health questions anytime",
      link: "/chatbot",
    },
    {
      icon: MapPin,
      title: "Find Doctors",
      description: "Locate nearby dermatologists and healthcare facilities",
      link: "/locator",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Fast & Accurate",
      description: "Get results in seconds using advanced AI models",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your health data is encrypted and secure",
    },
    {
      icon: History,
      title: "Track Progress",
      description: "Monitor your skin health journey over time",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/10 py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-block px-4 py-2 mb-6 rounded-full bg-accent/10 border border-accent/20">
            <span className="text-sm font-medium text-accent-foreground">AI-Powered Dermatology Assistant</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Skin Health,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Analyzed Instantly
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload a photo or describe symptoms to receive preliminary skin condition assessments powered by advanced AI technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/upload">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto">
                <Upload className="mr-2 h-5 w-5" />
                Upload Image
              </Button>
            </Link>
            <Link to="/symptoms">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <FileText className="mr-2 h-5 w-5" />
                Check Symptoms
              </Button>
            </Link>
          </div>
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground flex items-start gap-2">
              <Shield className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <span>
                <strong>Medical Disclaimer:</strong> SkinNova provides preliminary suggestions for educational purposes only. 
                Always consult a qualified dermatologist for proper diagnosis and treatment.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How SkinNova Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our comprehensive platform provides multiple ways to assess and manage your skin health
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link to={feature.link} key={index}>
                <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full border-border/50 hover:border-accent/50">
                  <div className="rounded-full w-12 h-12 bg-gradient-to-br from-primary to-accent/50 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-secondary to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SkinNova?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="rounded-full w-16 h-16 bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-semibold text-xl mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-accent/20">
            <Star className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust SkinNova for preliminary skin health assessments
            </p>
            <Link to="/upload">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Start Your Analysis
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
