/* eslint-disable @typescript-eslint/no-explicit-any */
import { ValidationResult, ValidationError } from "../types/validation";

interface ValidationResponse {
  valid: boolean;
  errors?: ValidationError;
}

export class GeneralValidator {
  static validate(data: any): ValidationResult {
    const errors: ValidationError = {};

    // Validation du nom
    const nameError = this.validateName(data.name);
    if (nameError) errors.name = nameError;

    // Validation de l'adresse
    const addressError = this.validateAddress(data.address);
    if (addressError) errors.address = addressError;

    // Validation de la latitude
    const latitudeError = this.validateLatitude(data.latitude, data.longitude);
    if (latitudeError) errors.latitude = latitudeError;

    // Validation de la longitude
    const longitudeError = this.validateLongitude(
      data.longitude,
      data.latitude,
    );
    if (longitudeError) errors.longitude = longitudeError;

    // Validation de la description
    const descriptionError = this.validateDescription(data.description);
    if (descriptionError) errors.description = descriptionError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  private static validateName(name: any): string | undefined {
    if (!name || String(name).trim() === "") {
      return "Le nom du parking est requis";
    }

    const trimmed = String(name).trim();
    if (trimmed.length < 3) {
      return "Le nom doit contenir au minimum 3 caractères";
    }

    if (trimmed.length > 100) {
      return "Le nom ne doit pas dépasser 100 caractères";
    }

    return undefined;
  }

  private static validateAddress(address: any): string | undefined {
    if (!address || String(address).trim() === "") {
      return "L'adresse est requise";
    }

    const trimmed = String(address).trim();
    if (trimmed.length < 5) {
      return "L'adresse doit contenir au minimum 5 caractères";
    }

    if (trimmed.length > 200) {
      return "L'adresse ne doit pas dépasser 200 caractères";
    }

    return undefined;
  }

  private static validateLatitude(
    latitude: any,
    longitude: any,
  ): string | undefined {
    if (latitude === null || latitude === undefined || latitude === "") {
      return undefined;
    }

    const lat = parseFloat(String(latitude));
    if (isNaN(lat)) {
      return "La latitude doit être un nombre valide";
    }

    if (lat < -90 || lat > 90) {
      return "La latitude doit être entre -90 et +90";
    }

    if (longitude === null || longitude === undefined || longitude === "") {
      return "Si la latitude est remplie, la longitude est requise";
    }

    return undefined;
  }

  private static validateLongitude(
    longitude: any,
    latitude: any,
  ): string | undefined {
    if (longitude === null || longitude === undefined || longitude === "") {
      return undefined;
    }

    const lng = parseFloat(String(longitude));
    if (isNaN(lng)) {
      return "La longitude doit être un nombre valide";
    }

    if (lng < -180 || lng > 180) {
      return "La longitude doit être entre -180 et +180";
    }

    if (latitude === null || latitude === undefined || latitude === "") {
      return "Si la longitude est remplie, la latitude est requise";
    }

    return undefined;
  }

  private static validateDescription(description: any): string | undefined {
    if (!description || String(description).trim() === "") {
      return undefined;
    }

    const trimmed = String(description).trim();
    if (trimmed.length < 10) {
      return "La description doit contenir au minimum 10 caractères";
    }

    if (trimmed.length > 200) {
      return "La description ne doit pas dépasser 200 caractères";
    }

    return undefined;
  }
}

// Export functions for route handlers
export function validateParking(data: any): ValidationResponse {
  const validator = new GeneralValidator();
  const result = validator.validate(data);

  return {
    valid: result.isValid,
    errors: result.errors,
  };
}

export function validateSection(
  section: string,
  data: any,
): ValidationResponse {
  const errors: ValidationError = {};

  switch (section) {
    case "general":
      // Validate general info
      if (data.name) {
        const nameError = GeneralValidator["validateName"](data.name);
        if (nameError) errors.name = nameError;
      }
      if (data.address) {
        const addressError = GeneralValidator["validateAddress"](data.address);
        if (addressError) errors.address = addressError;
      }
      if (data.latitude !== undefined || data.longitude !== undefined) {
        const latError = GeneralValidator["validateLatitude"](
          data.latitude,
          data.longitude,
        );
        if (latError) errors.latitude = latError;
        const lngError = GeneralValidator["validateLongitude"](
          data.longitude,
          data.latitude,
        );
        if (lngError) errors.longitude = lngError;
      }
      break;

    case "capacity":
      // Validate total_spots
      if (data.total_spots) {
        if (!data.total_spots.floorsCount || data.total_spots.floorsCount < 1) {
          errors.floorsCount = "Le nombre d'étages doit être au moins 1";
        }
        if (!Array.isArray(data.total_spots.floors)) {
          errors.floors = "Les étages doivent être un tableau";
        }
      }
      break;

    case "contacts":
      // Validate contacts
      if (data.contacts) {
        const contacts = data.contacts;
        if (
          !contacts.phone_landline ||
          !String(contacts.phone_landline).trim()
        ) {
          errors.phone_landline = "Le téléphone fixe est requis";
        }
        if (!contacts.phone_gsm || !String(contacts.phone_gsm).trim()) {
          errors.phone_gsm = "Le téléphone GSM est requis";
        }
        if (!contacts.email || !String(contacts.email).trim()) {
          errors.email = "L'email est requis";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(contacts.email))) {
          errors.email = "L'email n'est pas valide";
        }
      }
      break;

    case "offers":
      // Validate special offers
      if (data.special_offers && Array.isArray(data.special_offers)) {
        data.special_offers.forEach((offer: any, index: number) => {
          if (
            offer.discount_percentage &&
            (offer.discount_percentage < 0 || offer.discount_percentage > 100)
          ) {
            errors[`offer_${index}_discount`] =
              "Le pourcentage de réduction doit être entre 0 et 100";
          }
        });
      }
      break;

    default:
      errors.section = `Section '${section}' non reconnue`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors: Object.keys(errors).length > 0 ? errors : undefined,
  };
}
