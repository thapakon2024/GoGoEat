import axios, { type AxiosResponse } from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000/api";

interface PlaceSearchResult {
	results?: Array<{
		name: string;
		geometry: {
			location: {
				lat: number;
				lng: number;
			};
		};
		place_id: string;
		formatted_address: string;
	}>;
}

interface TransportOption {
	duration: string;
	distance: string;
	mode: string;
}

interface RecommendationResponse {
	best: string;
	options: Record<string, TransportOption>;
	url: string;
}

interface RoutePayload {
	origin: string;
	destination: string;
	mode?: string;
}

interface RouteStep {
	distance: { text: string; value: number };
	duration: { text: string; value: number };
	html_instructions: string;
	travel_mode: string;
}

interface RouteResponse {
	distance: string;
	duration: string;
	steps?: RouteStep[];
}

export const searchPlace = (
	query: string,
): Promise<AxiosResponse<PlaceSearchResult>> =>
	axios.get(`${API_BASE}/search`, { params: { query } });

export const recommend = (
	origin: string,
	destination: string,
): Promise<AxiosResponse<RecommendationResponse>> =>
	axios.post(`${API_BASE}/recommend`, { origin, destination });

export const computeRoute = (
	payload: RoutePayload,
): Promise<AxiosResponse<RouteResponse>> =>
	axios.post(`${API_BASE}/route`, payload);
