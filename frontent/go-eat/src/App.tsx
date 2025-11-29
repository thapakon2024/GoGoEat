import { useState, useEffect } from "react";
import {
	Container,
	Box,
	Typography,
	Paper,
	Grid,
	CircularProgress,
	Alert,
	ThemeProvider,
	createTheme,
	CssBaseline,
} from "@mui/material";
import SearchBar from "./components/SearchBar.tsx";
import ResultCard from "./components/ResultCard.tsx";
import MapPreview from "./components/MapPreview.tsx";
import type { SearchResult, RouteInfo, Location } from "./types";
import {
	getCurrentLocation,
	calculateAllRoutes,
	findFastestRoute,
	openInGoogleMaps,
} from "./services/googleMapsService";

// สร้าง Material-UI theme - GoGoEat Design
const theme = createTheme({
	palette: {
		mode: "light",
		primary: {
			main: "#FF6B35",
			light: "#FF8C61",
			dark: "#E85A2A",
		},
		secondary: {
			main: "#FFA500",
			light: "#FFB733",
			dark: "#E69500",
		},
		background: {
			default: "#FFF8F3",
			paper: "#FFFFFF",
		},
		text: {
			primary: "#2D2D2D",
			secondary: "#757575",
		},
		divider: "#FFE5D9",
		success: {
			main: "#4CAF50",
		},
		warning: {
			main: "#FF9800",
		},
	},
	typography: {
		fontFamily:
			'"Prompt", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		h1: { fontWeight: 700, letterSpacing: "-0.02em", color: "#2D2D2D" },
		h3: { fontWeight: 700, letterSpacing: "-0.01em", color: "#2D2D2D" },
		h5: { fontWeight: 600, color: "#2D2D2D" },
		h6: { fontWeight: 600, color: "#2D2D2D" },
		body1: { letterSpacing: "0.01em", color: "#2D2D2D" },
		body2: { color: "#757575" },
	},
	shape: {
		borderRadius: 12,
	},
	components: {
		MuiPaper: {
			styleOverrides: {
				root: {
					backgroundImage: "none",
					border: "1px solid #FFE5D9",
					boxShadow: "0 2px 8px rgba(255, 107, 53, 0.08)",
				},
			},
		},
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: "none",
					fontWeight: 600,
					borderRadius: 8,
					boxShadow: "none",
					"&:hover": {
						boxShadow: "0 4px 12px rgba(255, 107, 53, 0.2)",
					},
				},
				contained: {
					background: "linear-gradient(135deg, #FF6B35 0%, #FF8C61 100%)",
					color: "#FFFFFF",
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					boxShadow: "0 2px 8px rgba(255, 107, 53, 0.08)",
					border: "1px solid #FFE5D9",
					"&:hover": {
						boxShadow: "0 4px 16px rgba(255, 107, 53, 0.15)",
					},
				},
			},
		},
	},
});

export default function App() {
	const [origin, setOrigin] = useState<Location | null>(null);
	const [destination, setDestination] = useState<SearchResult | null>(null);
	const [routes, setRoutes] = useState<RouteInfo[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// โหลดตำแหน่งปัจจุบันตอนเริ่มต้น
	useEffect(() => {
		getCurrentLocation()
			.then((location) => setOrigin(location))
			.catch((err) => console.error("Failed to get current location:", err));
	}, []);

	const handleSelectDestination = async (location: SearchResult) => {
		setDestination(location);
		setError(null);

		// ถ้ายังไม่มี origin ให้ลองขออีกครั้ง
		let currentOrigin = origin;
		if (!currentOrigin) {
			try {
				currentOrigin = await getCurrentLocation();
				setOrigin(currentOrigin);
			} catch {
				setError("กรุณาอนุญาตการเข้าถึงตำแหน่งของคุณ");
				return;
			}
		}

		// คำนวณเส้นทางทั้งหมด
		setLoading(true);
		try {
			const calculatedRoutes = await calculateAllRoutes(
				currentOrigin,
				location.location,
			);

			if (calculatedRoutes.length === 0) {
				setError("ไม่สามารถคำนวณเส้นทางได้ กรุณาลองใหม่อีกครั้ง");
			} else {
				setRoutes(calculatedRoutes);
			}
		} catch (err) {
			console.error("Route calculation error:", err);
			setError("เกิดข้อผิดพลาดในการคำนวณเส้นทาง");
		} finally {
			setLoading(false);
		}
	};

	const handleNavigate = (route: RouteInfo) => {
		if (origin && destination) {
			openInGoogleMaps(origin, destination.location, route.mode);
		}
	};

	const fastestRoute = findFastestRoute(routes);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box
				sx={{
					minHeight: "100vh",
					background: "#FFF8F3",
					py: 6,
				}}
			>
				<Container maxWidth="md">
				{/* Header */}
				<Box sx={{ mb: 6, textAlign: "center" }}>
					<Typography
						variant="h3"
						component="h1"
						sx={{
							fontWeight: 700,
							background: "linear-gradient(135deg, #FF6B35 0%, #FF8C61 100%)",
							backgroundClip: "text",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
							mb: 1,
						}}
					>
						🍜 GoGoEat
					</Typography>
					<Typography variant="body1" sx={{ color: "text.secondary" }}>
						หาเส้นทางที่เหมาะสมที่สุด
					</Typography>
				</Box>					{/* Search Section */}
					<Paper
						elevation={0}
						sx={{
							p: 3,
							mb: 4,
							border: "1px solid",
							borderColor: "divider",
						}}
					>
						<SearchBar
							onSelectLocation={handleSelectDestination}
							label="คุณอยากไปร้านไหน?"
							placeholder='พิมพ์ชื่อร้าน เช่น "Shabushi Central" หรือใช้ตำแหน่งปัจจุบัน'
						/>
					</Paper>
					{/* Error Alert */}
					{error && (
						<Alert
							severity="error"
							sx={{ mb: 4 }}
							onClose={() => setError(null)}
						>
							{error}
						</Alert>
					)}
					{/* Loading */}
					{loading && (
						<Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
							<CircularProgress size={60} />
						</Box>
					)}
					{/* Results */}
					{!loading && routes.length > 0 && destination && (
						<>
							{/* Destination Info */}
							<Paper
								elevation={0}
								sx={{
									p: 3,
									mb: 4,
									border: "1px solid",
									borderColor: "divider",
								}}
							>
								<Typography variant="h5" gutterBottom sx={{ fontWeight: 500 }}>
									{destination.name}
								</Typography>
								<Typography variant="body2" color="text.secondary">
									{destination.address}
								</Typography>
							</Paper>

							{/* Route Cards */}
							<Typography
								variant="h6"
								gutterBottom
								sx={{ color: "text.primary", mb: 3, fontWeight: 500 }}
							>
								เลือกพาหนะที่เหมาะสม
							</Typography>
							<Grid container spacing={3} sx={{ mb: 4 }}>
								{routes.map((route) => (
									<Grid size={{ xs: 12, sm: 6, md: 3 }} key={route.mode}>
										<ResultCard
											route={route}
											isFastest={fastestRoute?.mode === route.mode}
											onNavigate={() => handleNavigate(route)}
										/>
									</Grid>
								))}
							</Grid>

							{/* Map Preview */}
							{origin && (
								<MapPreview
									origin={origin}
									destination={destination.location}
								/>
							)}
						</>
					)}
					{/* Empty State */}
					{!loading && routes.length === 0 && !destination && (
						<>
							<Paper
								elevation={0}
								sx={{
									p: 6,
									textAlign: "center",
									mb: 4,
									border: "1px solid",
									borderColor: "divider",
								}}
							>
								<Typography variant="body1" color="text.secondary">
									ค้นหาสถานที่ที่คุณต้องการไป
								</Typography>
							</Paper>

							{/* แสดงแผนที่ปัจจุบัน */}
							{origin && (
								<Paper
									elevation={0}
									sx={{
										overflow: "hidden",
										borderRadius: 2,
										border: "1px solid",
										borderColor: "divider",
									}}
								>
									<Box
										sx={{ width: "100%", height: 400, position: "relative" }}
									>
										<iframe
											title="Google Maps - ตำแหน่งปัจจุบัน"
											width="100%"
											height="400"
											style={{ border: 0 }}
											loading="lazy"
											allowFullScreen
											src={`https://www.google.com/maps/embed/v1/view?key=${
												import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
											}&center=${origin.lat},${origin.lng}&zoom=15`}
										/>
									</Box>
								</Paper>
							)}
						</>
					)}
				</Container>

				{/* Footer */}
				<Box
					sx={{
						textAlign: "center",
						py: 4,
						borderTop: "1px solid",
						borderColor: "divider",
						mt: 8,
					}}
				>
					<Typography variant="body2" color="text.secondary">
						Made by yourself with ❤️
					</Typography>
				</Box>
			</Box>
		</ThemeProvider>
	);
}
