import mongoose from "mongoose";
import dotenv from "dotenv";
import Parking from "../models/Parking";

dotenv.config();

const mockParkings = [
  {
    name: "Parking Maarif Central",
    address: "Rue Ahmed Chawki, Casablanca",
    latitude: 33.586,
    longitude: -7.6178,
    type: "PUBLIC",
    status: "A",
    is_open: "N",
    base_price: "5 DHS/H",
    description:
      "Parking moderne au cœur du quartier Maarif avec services premium",
    access_hours: {
      is24_7: true,
      description: "Parking fermé temporairement",
      access_range: [],
    },
    total_spots: {
      floors: 2,
      vehicles: {
        car: { capacity: 120, available: 61, electric: 14, shadow: 80 },
        moto: { capacity: 14, available: 9, electric: 20, shadow: 80 },
        truck: { capacity: 6, available: 2, shadow: 80 },
      },
    },
    rating: { average_rating: 4.5, total_reviews: 256 },
    tariff: {
      tariff_types: ["PERIOD"],
      car: {
        vehicle_type: "CAR",
        currency_code: "MAD",
        grace_period_minutes: 15,
        lost_ticket_fee: 30.0,
        max_stay_hours: 48,
        hourly_rates: [],
        period_rates: [
          {
            period_type: "DAY",
            period_start: "08:00:00",
            period_end: "20:00:00",
            price: 10.0,
          },
          {
            period_type: "NIGHT",
            period_start: "20:00:00",
            period_end: "08:00:00",
            price: 8.0,
          },
        ],
      },
      moto: {
        vehicle_type: "MOTO",
        currency_code: "MAD",
        grace_period_minutes: 25,
        lost_ticket_fee: 55.0,
        max_stay_hours: 48,
        hourly_rates: [],
        period_rates: [
          {
            period_type: "DAY",
            period_start: "08:00:00",
            period_end: "20:00:00",
            price: 15.0,
          },
          {
            period_type: "NIGHT",
            period_start: "20:00:00",
            period_end: "08:00:00",
            price: 50.0,
          },
        ],
      },
      truck: {
        vehicle_type: "TRUCK",
        currency_code: "MAD",
        grace_period_minutes: 55,
        lost_ticket_fee: 155.0,
        max_stay_hours: 48,
        hourly_rates: [],
        period_rates: [
          {
            period_type: "DAY",
            period_start: "08:00:00",
            period_end: "20:00:00",
            price: 45.0,
          },
          {
            period_type: "NIGHT",
            period_start: "20:00:00",
            period_end: "08:00:00",
            price: 100.0,
          },
        ],
      },
    },
    supported_categories: [
      {
        id: 79,
        name: "Voiture",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/car.png",
        vehicle_type: "car",
      },
      {
        id: 80,
        name: "Moto",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/moto.png",
        vehicle_type: "moto",
      },
      {
        id: 112,
        name: "Camion",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/truck.png",
        vehicle_type: "truck",
      },
    ],
    services_by_vehicle: [
      {
        key: "CHARGE_ELECTRIC",
        name: "Recharge VE rapide",
        description: "Recharge rapide véhicule électrique",
        icon: "https://www.otoparking.com/parking/icons/services/charging_station.png",
        vehicles: {
          car: { base_price: 45.0, currency: "MAD", duration_minutes: 60 },
        },
      },
      {
        key: "LAVAGE",
        name: "Lavage Express",
        description: "Lavage intérieur et extérieur rapide",
        icon: "https://www.otoparking.com/parking/icons/services/car_wash.png",
        vehicles: {
          car: { base_price: 42.0, currency: "MAD", duration_minutes: 30 },
          moto: { base_price: 35.0, currency: "MAD", duration_minutes: 20 },
        },
      },
      {
        key: "NETTOYAGE_INTERIEUR",
        name: "Nettoyage intérieur",
        description: "Aspiration et nettoyage intérieur",
        icon: "https://www.otoparking.com/parking/icons/services/car_interior_clean.png",
        vehicles: {
          car: { base_price: 30.0, currency: "MAD", duration_minutes: 25 },
        },
      },
      {
        key: "PRIORITY_ACCESS",
        name: "Accès PMR",
        description: "Stationnement réservé PMR",
        icon: "https://www.otoparking.com/parking/icons/services/priority_parking.png",
        vehicles: {
          car: { base_price: 0.0, currency: "MAD", duration_minutes: null },
        },
      },
    ],
    multimedia: {
      images: [
        {
          url: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800",
          subtype: "COVER",
          order: 1,
        },
        {
          url: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=400",
          subtype: "AVATAR",
          order: 0,
        },
        {
          url: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600",
          subtype: "GALLERY",
          order: 2,
        },
        {
          url: "https://images.unsplash.com/photo-1621929747188-0b4dc28498d2?w=600",
          subtype: "GALLERY",
          order: 3,
        },
      ],
      videos: [],
    },
    features: [
      {
        name: "Accès PMR",
        icon_url: "https://www.otoparking.com/parking/features/disabled.png",
      },
      {
        name: "Adapté aux véhicules électriques",
        icon_url: "https://www.otoparking.com/parking/features/ev.png",
      },
      {
        name: "Éclairage de sécurité",
        icon_url: "https://www.otoparking.com/parking/features/lighting.png",
      },
      {
        name: "Entrée sécurisée",
        icon_url:
          "https://www.otoparking.com/parking/features/secure-entry.png",
      },
      {
        name: "Parking couvert",
        icon_url: "https://www.otoparking.com/parking/features/covered.png",
      },
      {
        name: "Sécurité incendie",
        icon_url: "https://www.otoparking.com/parking/features/fire-safety.png",
      },
    ],
    contacts: {
      phone_landline: "0522506285",
      phone_gsm: "0691664014",
      phone_whatsapp: "212606294817",
      email: "contact41@otoparking.ma",
      office_address: "Bureau 41, Avenue Al Massira, Casablanca",
    },
    special_offers: [
      {
        code: "OFF_FIN_ANNEE",
        title: "Offre fin d'année",
        description: "-20% sur tous les stationnements",
        discount_percentage: 20,
        valid_from: "2025-12-01",
        valid_until: "2025-12-31",
        is_active: true,
        applicable_vehicles: ["car", "moto"],
        active: true,
      },
      {
        code: "OFF_PRINTEMPS",
        title: "Offre printemps",
        description: "-15% pour le printemps",
        discount_percentage: 15,
        valid_from: "2025-03-01",
        valid_until: "2025-05-31",
        is_active: false,
        applicable_vehicles: ["car", "moto", "truck"],
        active: false,
      },
    ],
    totalPlaces: 140,
    availablePlaces: 72,
    rules_and_policies:
      "https://www.otoparking.com/Terms-and-conditions/ParkingMaarifCentral",
  },
  {
    name: "Parking Twin Center",
    address: "Boulevard Zerktouni, Casablanca",
    latitude: 33.5912,
    longitude: -7.6356,
    type: "PRIVATE",
    status: "A",
    is_open: "Y",
    base_price: "8 DHS/H",
    description: "Parking souterrain moderne sous le Twin Center",
    access_hours: {
      is24_7: false,
      description: "Ouvert de 6h à 23h",
      access_range: ["06:00", "23:00"],
    },
    total_spots: {
      floors: 3,
      vehicles: {
        car: { capacity: 250, available: 180, electric: 30, shadow: 250 },
        moto: { capacity: 50, available: 35, electric: 10, shadow: 50 },
      },
    },
    rating: { average_rating: 4.8, total_reviews: 412 },
    tariff: {
      tariff_types: ["HOURLY"],
      car: {
        vehicle_type: "CAR",
        currency_code: "MAD",
        grace_period_minutes: 10,
        lost_ticket_fee: 50.0,
        max_stay_hours: 24,
        hourly_rates: [
          { from_hour: 0, to_hour: 1, price: 8 },
          { from_hour: 1, to_hour: 3, price: 6 },
          { from_hour: 3, to_hour: 24, price: 5 },
        ],
        period_rates: [],
      },
      moto: {
        vehicle_type: "MOTO",
        currency_code: "MAD",
        grace_period_minutes: 15,
        lost_ticket_fee: 30.0,
        max_stay_hours: 24,
        hourly_rates: [
          { from_hour: 0, to_hour: 1, price: 4 },
          { from_hour: 1, to_hour: 24, price: 3 },
        ],
        period_rates: [],
      },
    },
    supported_categories: [
      {
        id: 79,
        name: "Voiture",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/car.png",
        vehicle_type: "car",
      },
      {
        id: 80,
        name: "Moto",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/moto.png",
        vehicle_type: "moto",
      },
    ],
    services_by_vehicle: [
      {
        key: "CHARGE_ELECTRIC",
        name: "Recharge VE rapide",
        description: "Recharge rapide véhicule électrique",
        icon: "https://www.otoparking.com/parking/icons/services/charging_station.png",
        vehicles: {
          car: { base_price: 50.0, currency: "MAD", duration_minutes: 45 },
        },
      },
    ],
    multimedia: {
      images: [
        {
          url: "https://images.unsplash.com/photo-1621929747188-0b4dc28498d2?w=800",
          subtype: "COVER",
          order: 1,
        },
      ],
      videos: [],
    },
    features: [
      {
        name: "Accès PMR",
        icon_url: "https://www.otoparking.com/parking/features/disabled.png",
      },
      {
        name: "Parking couvert",
        icon_url: "https://www.otoparking.com/parking/features/covered.png",
      },
      {
        name: "Sécurité 24/7",
        icon_url:
          "https://www.otoparking.com/parking/features/secure-entry.png",
      },
    ],
    contacts: {
      phone_landline: "0522334455",
      phone_gsm: "0661223344",
      phone_whatsapp: "212661223344",
      email: "twincenter@otoparking.ma",
      office_address: "Twin Center, Bd Zerktouni, Casablanca",
    },
    special_offers: [],
    totalPlaces: 300,
    availablePlaces: 215,
    rules_and_policies:
      "https://www.otoparking.com/Terms-and-conditions/TwinCenter",
  },
  {
    name: "Parking Anfa Place",
    address: "Boulevard de la Corniche, Casablanca",
    latitude: 33.5847,
    longitude: -7.6652,
    type: "PUBLIC",
    status: "I",
    is_open: "N",
    base_price: "6 DHS/H",
    description: "Grand parking avec vue sur la corniche",
    access_hours: {
      is24_7: true,
      description: "Ouvert 24h/24",
      access_range: [],
    },
    total_spots: {
      floors: 1,
      vehicles: {
        car: { capacity: 80, available: 0, electric: 5, shadow: 20 },
        moto: { capacity: 20, available: 0, electric: 0, shadow: 0 },
        truck: { capacity: 10, available: 0, shadow: 0 },
      },
    },
    rating: { average_rating: 3.9, total_reviews: 89 },
    tariff: {
      tariff_types: ["PERIOD"],
      car: {
        vehicle_type: "CAR",
        currency_code: "MAD",
        grace_period_minutes: 20,
        lost_ticket_fee: 40.0,
        max_stay_hours: 72,
        hourly_rates: [],
        period_rates: [
          {
            period_type: "DAY",
            period_start: "07:00:00",
            period_end: "19:00:00",
            price: 12.0,
          },
          {
            period_type: "NIGHT",
            period_start: "19:00:00",
            period_end: "07:00:00",
            price: 6.0,
          },
        ],
      },
    },
    supported_categories: [
      {
        id: 79,
        name: "Voiture",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/car.png",
        vehicle_type: "car",
      },
      {
        id: 80,
        name: "Moto",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/moto.png",
        vehicle_type: "moto",
      },
      {
        id: 112,
        name: "Camion",
        icon_url: "https://www.otoparking.com/parking/icons/vehicles/truck.png",
        vehicle_type: "truck",
      },
    ],
    services_by_vehicle: [],
    multimedia: {
      images: [
        {
          url: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800",
          subtype: "COVER",
          order: 1,
        },
      ],
      videos: [],
    },
    features: [
      {
        name: "Parking couvert",
        icon_url: "https://www.otoparking.com/parking/features/covered.png",
      },
    ],
    contacts: {
      phone_landline: "0522778899",
      phone_gsm: "0699887766",
      phone_whatsapp: "212699887766",
      email: "anfa@otoparking.ma",
      office_address: "Anfa Place, Casablanca",
    },
    special_offers: [],
    totalPlaces: 110,
    availablePlaces: 0,
    rules_and_policies:
      "https://www.otoparking.com/Terms-and-conditions/AnfaPlace",
  },
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("MONGODB_URI environment variable is not defined");
    }

    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    // Clear existing parkings
    await Parking.deleteMany({});
    console.log("Cleared existing parkings");

    // Insert mock data
    const insertedParkings = await Parking.insertMany(mockParkings);
    console.log(
      `Successfully inserted ${insertedParkings.length} parkings into the database`
    );

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
