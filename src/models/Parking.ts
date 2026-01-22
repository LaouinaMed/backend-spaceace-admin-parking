import mongoose, { Document, Schema } from "mongoose";

export interface IVehicleCapacity {
  capacity: number;
  available: number;
  electric?: number;
  shadow?: number;
}

const vehicleCapacitySchema = new Schema<IVehicleCapacity>(
  {
    capacity: { type: Number, required: true },
    available: { type: Number, required: true },
    electric: { type: Number },
    shadow: { type: Number },
  },
  { _id: false }
);

export interface IHourlyRate {
  from_hour: number;
  to_hour: number;
  price: number;
}

const hourlyRateSchema = new Schema<IHourlyRate>(
  {
    from_hour: { type: Number, required: true },
    to_hour: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

export interface IPeriodRate {
  period_type: "DAY" | "NIGHT";
  period_start: string;
  period_end: string;
  price: number;
}

const periodRateSchema = new Schema<IPeriodRate>(
  {
    period_type: { type: String, enum: ["DAY", "NIGHT"], required: true },
    period_start: { type: String, required: true },
    period_end: { type: String, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

export interface IVehicleTariff {
  vehicle_type: string;
  currency_code: string;
  grace_period_minutes: number;
  lost_ticket_fee: number;
  max_stay_hours: number;
  hourly_rates: IHourlyRate[];
  period_rates: IPeriodRate[];
}

const vehicleTariffSchema = new Schema<IVehicleTariff>(
  {
    vehicle_type: { type: String, required: true },
    currency_code: { type: String, required: true },
    grace_period_minutes: { type: Number, required: true },
    lost_ticket_fee: { type: Number, required: true },
    max_stay_hours: { type: Number, required: true },
    hourly_rates: [hourlyRateSchema],
    period_rates: [periodRateSchema],
  },
  { _id: false }
);

export interface IVehicleCategory {
  id: number;
  name: string;
  icon_url: string;
  vehicle_type: string;
}

const vehicleCategorySchema = new Schema<IVehicleCategory>(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    icon_url: { type: String, required: true },
    vehicle_type: { type: String, required: true },
  },
  { _id: false }
);

export interface IService {
  key: string;
  name: string;
  description: string;
  icon: string;
  vehicles: Record<
    string,
    {
      base_price: number;
      currency: string;
      duration_minutes: number | null;
    }
  >;
}

const serviceSchema = new Schema<IService>(
  {
    key: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    vehicles: { type: Schema.Types.Mixed, required: true },
  },
  { _id: false }
);

export interface IMediaItem {
  url: string;
  subtype: "COVER" | "AVATAR" | "GALLERY";
  order: number;
}

const mediaItemSchema = new Schema<IMediaItem>(
  {
    url: { type: String },
    subtype: {
      type: String,
      enum: ["COVER", "AVATAR", "GALLERY"],
    },
    order: { type: Number },
  },
  { _id: false }
);

export interface IFeature {
  name: string;
  icon_url: string;
}

const featureSchema = new Schema<IFeature>(
  {
    name: { type: String, required: true },
    icon_url: { type: String, required: true },
  },
  { _id: false }
);

export interface IContacts {
  phone_landline: string;
  phone_gsm: string;
  phone_whatsapp: string;
  email: string;
  office_address: string;
}

const contactsSchema = new Schema<IContacts>(
  {
    phone_landline: { type: String, required: true },
    phone_gsm: { type: String, required: true },
    phone_whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    office_address: { type: String, required: true },
  },
  { _id: false }
);

export interface ISpecialOffer {
  code: string;
  title: string;
  description: string;
  discount_percentage: number;
  valid_from: string;
  valid_until: string;
  is_active: boolean;
  applicable_vehicles: string[];
  active: boolean;
}

const specialOfferSchema = new Schema<ISpecialOffer>(
  {
    code: { type: String },
    title: { type: String },
    description: { type: String },
    discount_percentage: { type: Number },
    valid_from: { type: String },
    valid_until: { type: String },
    is_active: { type: Boolean },
    applicable_vehicles: [String],
    active: { type: Boolean },
  },
  { _id: false }
);

export interface IAccessHours {
  is24_7: boolean;
  description: string;
  access_range: string[];
}

const accessHoursSchema = new Schema<IAccessHours>(
  {
    is24_7: { type: Boolean, required: true },
    description: { type: String, required: true },
    access_range: [String],
  },
  { _id: false }
);

export interface IFloor {
  floor: number;
  vehicles: {
    car?: IVehicleCapacity;
    moto?: IVehicleCapacity;
    truck?: IVehicleCapacity;
  };
}

const floorSchema = new Schema<IFloor>(
  {
    floor: { type: Number, required: true },
    vehicles: {
      car: vehicleCapacitySchema,
      moto: vehicleCapacitySchema,
      truck: vehicleCapacitySchema,
    },
  },
  { _id: false }
);

export interface ITotalSpots {
  floorsCount: number;
  floors: IFloor[];
}

const totalSpotsSchema = new Schema<ITotalSpots>(
  {
    floorsCount: { type: Number, required: true },
    floors: [floorSchema],
  },
  { _id: false }
);

export interface IRating {
  average_rating: number;
  total_reviews: number;
}

const ratingSchema = new Schema<IRating>(
  {
    average_rating: { type: Number },
    total_reviews: { type: Number },
  },
  { _id: false }
);

export interface ITariff {
  tariff_types: ("HOURLY" | "PERIOD")[];
  car?: IVehicleTariff;
  moto?: IVehicleTariff;
  truck?: IVehicleTariff;
}

const tariffSchema = new Schema<ITariff>(
  {
    tariff_types: [{ type: String, enum: ["HOURLY", "PERIOD"] }],
    car: vehicleTariffSchema,
    moto: vehicleTariffSchema,
    truck: vehicleTariffSchema,
  },
  { _id: false }
);

export interface IMultimedia {
  images: IMediaItem[];
  videos: IMediaItem[];
}

const multimediaSchema = new Schema<IMultimedia>(
  {
    images: [mediaItemSchema],
    videos: [mediaItemSchema],
  },
  { _id: false }
);

export interface IParking extends Document {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  type: "PUBLIC" | "PRIVATE";
  status: "A" | "I";
  is_open: "Y" | "N";
  base_price?: string;
  description?: string;
  access_hours: IAccessHours;
  total_spots: ITotalSpots;
  rating: IRating;
  tariff: ITariff;
  supported_categories: IVehicleCategory[];
  services_by_vehicle: IService[];
  multimedia: IMultimedia;
  features: IFeature[];
  contacts: IContacts;
  special_offers: ISpecialOffer[];
  totalPlaces: number;
  availablePlaces: number;
  rules_and_policies: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const parkingSchema = new Schema<IParking>(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    latitude: { type: Number },
    longitude: { type: Number },
    type: { type: String, enum: ["PUBLIC", "PRIVATE"] },
    status: { type: String, enum: ["A", "I"] },
    is_open: { type: String, enum: ["Y", "N"] },
    base_price: { type: String },
    description: String,
    access_hours: accessHoursSchema,
    total_spots: totalSpotsSchema,
    rating: ratingSchema,
    tariff: tariffSchema,
    supported_categories: [vehicleCategorySchema],
    services_by_vehicle: [serviceSchema],
    multimedia: multimediaSchema,
    features: [featureSchema],
    contacts: contactsSchema,
    special_offers: [specialOfferSchema],
    totalPlaces: { type: Number },
    availablePlaces: { type: Number },
    rules_and_policies: String,
  },
  { timestamps: true }
);

// Calcul automatique de totalPlaces et availablePlaces avant la sauvegarde
parkingSchema.pre("save", function (next) {
  if (this.total_spots?.floors && Array.isArray(this.total_spots.floors)) {
    let total = 0;
    let available = 0;

    this.total_spots.floors.forEach((floor: any) => {
      const vehicles = floor.vehicles;
      if (vehicles.car) {
        total += vehicles.car.capacity || 0;
        available += vehicles.car.available || 0;
      }
      if (vehicles.moto) {
        total += vehicles.moto.capacity || 0;
        available += vehicles.moto.available || 0;
      }
      if (vehicles.truck) {
        total += vehicles.truck.capacity || 0;
        available += vehicles.truck.available || 0;
      }
    });

    this.totalPlaces = total;
    this.availablePlaces = available;
  }
  next();
});

const Parking = mongoose.model<IParking>("Parking", parkingSchema);

export default Parking;
