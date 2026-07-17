const db = {
    "USA": {
        "Atlanta (ATL)": {
            "_common": { lat: 33.65213, lng: -84.44422, label: "Rental Car Center Pkwy" },
            companies: ["Hertz", "Enterprise", "Avis", "National", "Alamo", "Sixt", "Budget"]
        },
        "Los Angeles (LAX)": {
            "_common": { lat: 33.95352, lng: -118.37684, label: "9020 Aviation Blvd (New ConRAC)" },
            companies: ["Hertz", "Avis", "Sixt", "Enterprise", "Budget", "National"]
        },
        "Dallas (DFW)": {
            "_common": { lat: 32.89984, lng: -97.04031, label: "2424 E 38th St" },
            companies: ["Hertz", "Avis", "National", "Enterprise", "Budget"]
        },
        "Chicago (ORD)": {
            "_common": { lat: 41.99554, lng: -87.87851, label: "Multi-Modal Facility" },
            companies: ["Hertz", "Avis", "Enterprise", "Alamo"]
        },
        "Denver (DEN)": {
             "_common": { lat: 39.84501, lng: -104.67375, label: "78th Ave Return" },
             companies: ["Hertz", "Enterprise", "Avis", "Budget", "Dollar"]
        },
        "Orlando (MCO)": {
             "_split": {
                 "Hertz": { lat: 28.43121, lng: -81.30815 }, // Terminal A/B
                 "Avis": { lat: 28.43121, lng: -81.30815 },
                 "Sixt": { lat: 28.44800, lng: -81.30900 } // Off-site (7855 N Frontage Rd)
             }
        }
    },
    "France": {
        "Paris (CDG)": {
            // SPLIT: You must know which Terminal your flight departs from
            "_split": {
                "Hertz (Terminal 1)": { lat: 49.01420, lng: 2.54350 }, // Pro Parking T1
                "Hertz (Terminal 2)": { lat: 49.00350, lng: 2.57100 }, // Parking C/D
                "Avis (Terminal 1)": { lat: 49.01420, lng: 2.54350 },
                "Avis (Terminal 2)": { lat: 49.00350, lng: 2.57100 },
                "Europcar (Terminal 1)": { lat: 49.01420, lng: 2.54350 },
                "Europcar (Terminal 2)": { lat: 49.00350, lng: 2.57100 },
                "Sixt (Terminal 1)": { lat: 49.01420, lng: 2.54350 },
                "Sixt (Terminal 2)": { lat: 49.00350, lng: 2.57100 }
            }
        }
    },
    "United Kingdom": {
        "London Heathrow (LHR)": {
            "_split": {
                "Avis": { lat: 51.47021, lng: -0.45912 }, // Northrop Rd
                "Budget": { lat: 51.47021, lng: -0.45912 },
                "Hertz": { lat: 51.47721, lng: -0.44855 }, // Northern Perimeter Rd
                "Enterprise": { lat: 51.47750, lng: -0.44810 },
                "Sixt": { lat: 51.47520, lng: -0.43550 }, // Airport Gate Business Park
                "Europcar": { lat: 51.47780, lng: -0.45010 }
            }
        },
        "Manchester (MAN)": {
            // CONSOLIDATED: Car Rental Village
            "_common": { lat: 53.3638, lng: -2.2685, label: "Car Rental Village (Ringway Rd)" },
            companies: ["Hertz", "Avis", "Europcar", "Sixt", "Enterprise", "Budget"]
        }
    },
    "Spain": {
        "Madrid (MAD)": {
            // SPLIT: Terminals are kilometers apart
            "_split": {
                "Hertz (Terminal 1)": { lat: 40.4655, lng: -3.5715 }, // T1 Parking
                "Hertz (Terminal 4)": { lat: 40.4915, lng: -3.5935 }, // T4 Module B
                "Avis (Terminal 1)": { lat: 40.4655, lng: -3.5715 },
                "Avis (Terminal 4)": { lat: 40.4915, lng: -3.5935 },
                "Sixt (Terminal 1)": { lat: 40.4655, lng: -3.5715 },
                "Sixt (Terminal 4)": { lat: 40.4915, lng: -3.5935 }
            }
        }
    },
    "Australia": {
        "Sydney (SYD)": {
            // SPLIT: International (T1) vs Domestic (T2/T3) are totally different roads
            "_split": {
                "Hertz (International)": { lat: -33.9399, lng: 151.1753 }, // Arrivals Court
                "Hertz (Domestic)": { lat: -33.9320, lng: 151.1830 }, // Ross Smith Ave
                "Avis (International)": { lat: -33.9399, lng: 151.1753 },
                "Avis (Domestic)": { lat: -33.9320, lng: 151.1830 },
                "Sixt (International)": { lat: -33.9399, lng: 151.1753 },
                "Sixt (Domestic)": { lat: -33.9295, lng: 151.1855 } // Park on King / Off-site
            }
        },
        "Melbourne (MEL)": {
            // CONSOLIDATED: T123 Car Park Ground Floor
            "_common": { lat: -37.6690, lng: 144.8410, label: "T123 Car Park" },
            companies: ["Hertz", "Avis", "Europcar", "Sixt", "Redspot", "Budget"]
        }
    },
    "Japan": {
        "Tokyo Haneda (HND)": {
             "_split": {
                 "Toyota": { lat: 35.5451, lng: 139.7610 }, 
                 "Nissan": { lat: 35.5472, lng: 139.7645 },
                 "Hertz": { lat: 35.5451, lng: 139.7610 }
             }
        }
    },
    "Italy": {
        "Rome (FCO)": {
             // CONSOLIDATED: Parking Buildings A/B/C
             "_common": { lat: 41.7950, lng: 12.2510, label: "Parking B (Multilevel)" },
             companies: ["Hertz", "Avis", "Sixt", "Europcar", "Maggiore"]
        }
    }
};