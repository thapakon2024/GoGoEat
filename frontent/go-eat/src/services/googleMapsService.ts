import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import type {
	Location,
	RouteInfo,
	SearchResult,
	TransportMode,
} from "../types";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

let googleMapsLoaded = false;
let google: typeof window.google;

// โหลด Google Maps API
export const loadGoogleMaps = async (): Promise<void> => {
	if (googleMapsLoaded && window.google) {
		google = window.google;
		return;
	}

	setOptions({
		key: API_KEY,
		v: "weekly",
		libraries: ["places", "geometry"],
	});

	await importLibrary("places");
	await importLibrary("geometry");

	google = window.google;
	googleMapsLoaded = true;
};

// ค้นหาสถานที่จากชื่อหรือที่อยู่
export const searchPlaces = async (query: string): Promise<SearchResult[]> => {
	await loadGoogleMaps();

	return new Promise((resolve, reject) => {
		const service = new google.maps.places.PlacesService(
			document.createElement("div"),
		);

		const request = {
			query,
			fields: ["place_id", "name", "formatted_address", "geometry"],
		};

		service.textSearch(
			request,
			(
				results: google.maps.places.PlaceResult[] | null,
				status: google.maps.places.PlacesServiceStatus,
			) => {
				if (status === google.maps.places.PlacesServiceStatus.OK && results) {
					const searchResults: SearchResult[] = results.map(
						(place: google.maps.places.PlaceResult) => ({
							placeId: place.place_id || "",
							name: place.name || "",
							address: place.formatted_address || "",
							location: {
								lat: place.geometry?.location?.lat() || 0,
								lng: place.geometry?.location?.lng() || 0,
							},
						}),
					);
					resolve(searchResults);
				} else {
					reject(new Error(`Places search failed: ${status}`));
				}
			},
		);
	});
};

// คำนวณเส้นทางสำหรับแต่ละประเภทพาหนะ
export const calculateRoute = async (
	origin: Location,
	destination: Location,
	mode: TransportMode,
): Promise<RouteInfo | null> => {
	await loadGoogleMaps();

	return new Promise((resolve) => {
		const directionsService = new google.maps.DirectionsService();

		// แปลง TransportMode เป็น Google Maps TravelMode
		let travelMode: google.maps.TravelMode;
		switch (mode) {
			case "DRIVING":
				travelMode = google.maps.TravelMode.DRIVING;
				break;
			case "WALKING":
				travelMode = google.maps.TravelMode.WALKING;
				break;
			case "TRANSIT":
				travelMode = google.maps.TravelMode.TRANSIT;
				break;
			case "TWO_WHEELER":
				// Google Maps API ไม่มี TWO_WHEELER mode ใน TravelMode
				// ใช้ DRIVING แทน
				travelMode = google.maps.TravelMode.DRIVING;
				break;
			default:
				travelMode = google.maps.TravelMode.DRIVING;
		}

		const request: google.maps.DirectionsRequest = {
			origin: new google.maps.LatLng(origin.lat, origin.lng),
			destination: new google.maps.LatLng(destination.lat, destination.lng),
			travelMode,
			...(mode === "TRANSIT" && {
				transitOptions: {
					modes: [google.maps.TransitMode.BUS, google.maps.TransitMode.RAIL],
				},
			}),
		};

		directionsService.route(
			request,
			(
				result: google.maps.DirectionsResult | null,
				status: google.maps.DirectionsStatus,
			) => {
				if (status === google.maps.DirectionsStatus.OK && result) {
					const route = result.routes[0];
					const leg = route.legs[0];

					const routeInfo: RouteInfo = {
						mode,
						duration: leg.duration?.text || "",
						durationValue: leg.duration?.value || 0,
						distance: leg.distance?.text || "",
						distanceValue: leg.distance?.value || 0,
						polyline: route.overview_polyline,
					};

					resolve(routeInfo);
				} else {
					console.warn(`Directions request failed for ${mode}: ${status}`);
					resolve(null);
				}
			},
		);
	});
};

// คำนวณเส้นทางทั้งหมดพร้อมกัน
export const calculateAllRoutes = async (
	origin: Location,
	destination: Location,
): Promise<RouteInfo[]> => {
	const modes: TransportMode[] = [
		"DRIVING",
		"TWO_WHEELER",
		"WALKING",
		"TRANSIT",
	];

	const routePromises = modes.map((mode) =>
		calculateRoute(origin, destination, mode),
	);

	const results = await Promise.all(routePromises);

	// กรองเอาเฉพาะ route ที่มีข้อมูล
	return results.filter((route): route is RouteInfo => route !== null);
};

// หาเส้นทางที่เร็วที่สุด
export const findFastestRoute = (routes: RouteInfo[]): RouteInfo | null => {
	if (routes.length === 0) return null;

	return routes.reduce((fastest, current) => {
		return current.durationValue < fastest.durationValue ? current : fastest;
	});
};

// เปิด Google Maps เพื่อนำทาง
export const openInGoogleMaps = (
	origin: Location,
	destination: Location,
	mode: TransportMode,
): void => {
	const modeMap: Record<TransportMode, string> = {
		DRIVING: "driving",
		WALKING: "walking",
		TRANSIT: "transit",
		TWO_WHEELER: "driving", // Google Maps ไม่มี mode สำหรับมอเตอร์ไซค์โดยตรง
	};

	const url = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=${modeMap[mode]}`;

	window.open(url, "_blank");
};

// ดึงตำแหน่งปัจจุบันของผู้ใช้
export const getCurrentLocation = (): Promise<Location> => {
	return new Promise((resolve, reject) => {
		if (!navigator.geolocation) {
			reject(new Error("Geolocation is not supported by your browser"));
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				resolve({
					lat: position.coords.latitude,
					lng: position.coords.longitude,
				});
			},
			(error) => {
				reject(error);
			},
		);
	});
};
