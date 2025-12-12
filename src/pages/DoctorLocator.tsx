import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Navigation, Search, Clock, Star } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default icon issue in Leaflet
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  distance: string;
  rating: number;
  isOpen: boolean;
};

// Mock data for demo purposes
const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Dermatologist",
    address: "123 Medical Plaza, Suite 400",
    phone: "(555) 123-4567",
    lat: 37.7749,
    lng: -122.4194,
    distance: "0.8 miles",
    rating: 4.8,
    isOpen: true,
  },
  {
    id: "2",
    name: "City Skin Clinic",
    specialty: "Dermatology Center",
    address: "456 Health Ave, Floor 2",
    phone: "(555) 234-5678",
    lat: 37.7755,
    lng: -122.4185,
    distance: "1.2 miles",
    rating: 4.6,
    isOpen: true,
  },
  {
    id: "3",
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    address: "789 Wellness Blvd",
    phone: "(555) 345-6789",
    lat: 37.7765,
    lng: -122.4170,
    distance: "2.1 miles",
    rating: 4.9,
    isOpen: false,
  },
];

export default function DoctorLocator() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOpenOnly, setShowOpenOnly] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    setDoctors(mockDoctors);
  }, []);

  const handleLocateMe = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
          alert("Location found! Map will center to your position.");
        },
        (error) => {
          alert("Could not access location. Please allow location services.");
        }
      );
    } else {
      alert("Your browser does not support geolocation.");
    }
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOpen = !showOpenOnly || doctor.isOpen;
    return matchesSearch && matchesOpen;
  });

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Find Dermatologists</h1>
          <p className="text-muted-foreground text-lg">
            Locate nearby dermatologists and skin care specialists
          </p>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, specialty, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button onClick={handleLocateMe} className="bg-accent hover:bg-accent/90 text-white">
              <Navigation className="mr-2 h-4 w-4" />
              Use My Location
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Button
              variant={showOpenOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowOpenOnly(!showOpenOnly)}
              className={showOpenOnly ? "bg-accent hover:bg-accent/90 text-white" : ""}
            >
              <Clock className="mr-2 h-4 w-4" />
              Open Now
            </Button>
          </div>
        </Card>

        {/* Leaflet Map */}
        <Card className="p-6 mb-6">
          <MapContainer
            center={userLocation || [37.7749, -122.4194]}
            zoom={13}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            />
            {filteredDoctors.map((doctor) => (
              <Marker key={doctor.id} position={[doctor.lat, doctor.lng]}>
                <Popup>
                  <strong>{doctor.name}</strong>
                  <br />
                  {doctor.specialty}
                  <br />
                  {doctor.address}
                </Popup>
              </Marker>
            ))}
            {userLocation && <Marker position={userLocation}><Popup>You are here</Popup></Marker>}
          </MapContainer>
        </Card>

        {/* Doctor Cards */}
        <div className="space-y-4">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent/50 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-warning text-warning" />
                          <span className="text-sm font-medium">{doctor.rating}</span>
                        </div>
                        <span className="text-muted-foreground">•</span>
                        <Badge variant={doctor.isOpen ? "default" : "secondary"} className="text-xs">
                          {doctor.isOpen ? "Open Now" : "Closed"}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm ml-15">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 flex-shrink-0" />
                      <span>{doctor.address}</span>
                      <span className="text-accent font-medium">• {doctor.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4 flex-shrink-0" />
                      <span>{doctor.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:ml-4">
                  <Button variant="outline" size="sm" className="w-full md:w-auto">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                  <Button size="sm" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-white">
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <Card className="p-12 text-center">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or enable location services
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
