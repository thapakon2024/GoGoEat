import { useEffect, useRef } from "react";
import { Box, Paper } from "@mui/material";
import type { Location } from "../types";

interface MapPreviewProps {
	origin: Location;
	destination: Location;
}

export default function MapPreview({ origin, destination }: MapPreviewProps) {
	const mapRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!origin || !destination || !mapRef.current) return;

		const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

		// ตรวจสอบว่ามี API Key หรือไม่
		if (!apiKey) {
			console.error("Google Maps API Key is missing");
			mapRef.current.innerHTML =
				'<div style="padding: 20px; text-align: center; color: red;">กรุณาตั้งค่า VITE_GOOGLE_MAPS_API_KEY ในไฟล์ .env</div>';
			return;
		}

		const iframe = document.createElement("iframe");

		iframe.width = "100%";
		iframe.height = "400";
		iframe.style.border = "0";
		iframe.loading = "lazy";
		iframe.setAttribute("allowfullscreen", "");

		// ใช้ Google Maps Embed API
		const originStr = `${origin.lat},${origin.lng}`;
		const destStr = `${destination.lat},${destination.lng}`;
		iframe.src = `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${encodeURIComponent(originStr)}&destination=${encodeURIComponent(destStr)}&mode=driving`;

		// เพิ่ม error handler
		iframe.onerror = () => {
			console.error("Failed to load Google Maps iframe");
			if (mapRef.current) {
				mapRef.current.innerHTML =
					'<div style="padding: 20px; text-align: center; color: red;">ไม่สามารถโหลดแผนที่ได้ กรุณาตรวจสอบ API Key</div>';
			}
		};

		mapRef.current.innerHTML = "";
		mapRef.current.appendChild(iframe);
	}, [origin, destination]);

	return (
		<Paper elevation={3} sx={{ overflow: "hidden", borderRadius: 2 }}>
			<Box ref={mapRef} sx={{ width: "100%", height: 400 }} />
		</Paper>
	);
}
