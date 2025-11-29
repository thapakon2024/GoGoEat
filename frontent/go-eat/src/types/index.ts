export type TransportMode = "DRIVING" | "WALKING" | "TRANSIT" | "TWO_WHEELER";

export interface Location {
	lat: number;
	lng: number;
	address?: string;
	name?: string;
}

export interface RouteInfo {
	mode: TransportMode;
	duration: string; // เวลาในรูปแบบ "12 mins"
	durationValue: number; // เวลาเป็นวินาที
	distance: string; // ระยะทางในรูปแบบ "5.2 km"
	distanceValue: number; // ระยะทางเป็นเมตร
	polyline?: string;
}

export interface SearchResult {
	placeId: string;
	name: string;
	address: string;
	location: Location;
}

export const TRANSPORT_MODES: {
	mode: TransportMode;
	label: string;
	icon: string;
	color: string;
}[] = [
	{ mode: "DRIVING", label: "รถยนต์", icon: "🚗", color: "#4CAF50" },
	{ mode: "TWO_WHEELER", label: "มอเตอร์ไซค์", icon: "🏍️", color: "#FF9800" },
	{ mode: "WALKING", label: "เดิน", icon: "🚶", color: "#2196F3" },
	{ mode: "TRANSIT", label: "รถสาธารณะ", icon: "🚌", color: "#9C27B0" },
];
