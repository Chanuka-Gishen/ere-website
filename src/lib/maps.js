import { business } from "@/constants/business";

const locationQuery = `${business.name}, ${business.address}`;

export function getGoogleMapsUrl() {
  const params = new URLSearchParams({
    api: "1",
    query: locationQuery,
  });

  if (business.googleMapsPlaceId) {
    params.set("query_place_id", business.googleMapsPlaceId);
  }

  return `https://www.google.com/maps/search/?${params.toString()}`;
}

export function getGoogleDirectionsUrl() {
  const params = new URLSearchParams({
    api: "1",
    destination: locationQuery,
  });

  if (business.googleMapsPlaceId) {
    params.set("destination_place_id", business.googleMapsPlaceId);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
