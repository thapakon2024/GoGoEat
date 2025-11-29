import {
	Card,
	CardContent,
	Typography,
	Box,
	Chip,
	Button,
	Stack,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import StraightenIcon from "@mui/icons-material/Straighten";
import NavigationIcon from "@mui/icons-material/Navigation";
import type { RouteInfo, TransportMode } from "../types";

interface ResultCardProps {
	route: RouteInfo;
	isFastest?: boolean;
	onNavigate: () => void;
}

const getModeIcon = (mode: TransportMode) => {
	switch (mode) {
		case "DRIVING":
			return <DirectionsCarIcon />;
		case "TWO_WHEELER":
			return <TwoWheelerIcon />;
		case "WALKING":
			return <DirectionsWalkIcon />;
		case "TRANSIT":
			return <DirectionsBusIcon />;
	}
};

const getModeLabel = (mode: TransportMode) => {
	switch (mode) {
		case "DRIVING":
			return "รถยนต์";
		case "TWO_WHEELER":
			return "มอเตอร์ไซค์";
		case "WALKING":
			return "เดิน";
		case "TRANSIT":
			return "รถสาธารณะ";
	}
};

export default function ResultCard({
	route,
	isFastest = false,
	onNavigate,
}: ResultCardProps) {
	return (
		<Card
			elevation={0}
			sx={{
				position: "relative",
				border: "1px solid",
				borderColor: isFastest ? "#FF6B35" : "divider",
				transition: "all 0.2s ease",
				"&:hover": {
					borderColor: "#FF6B35",
					boxShadow: "0 4px 12px rgba(255,107,53,0.15)",
				},
			}}
		>
			{isFastest && (
				<Chip
					label="เร็วที่สุด"
					size="small"
					sx={{
						position: "absolute",
						top: 12,
						right: 12,
						fontWeight: 500,
						background: "linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)",
						color: "white",
					}}
				/>
			)}

			<CardContent>
				<Stack spacing={2.5}>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
						<Box
							sx={{ color: "#FF6B35", display: "flex", alignItems: "center" }}
						>
							{getModeIcon(route.mode)}
						</Box>
						<Typography variant="h6" component="div" sx={{ fontWeight: 500 }}>
							{getModeLabel(route.mode)}
						</Typography>
					</Box>

					<Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
						<Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
							<AccessTimeIcon
								fontSize="small"
								sx={{ color: "text.secondary" }}
							/>
							<Typography variant="body1" sx={{ fontWeight: 500 }}>
								{route.duration}
							</Typography>
						</Box>

						<Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
							<StraightenIcon
								fontSize="small"
								sx={{ color: "text.secondary" }}
							/>
							<Typography variant="body2" color="text.secondary">
								{route.distance}
							</Typography>
						</Box>
					</Box>

					<Button
						variant="contained"
						fullWidth
						startIcon={<NavigationIcon />}
						onClick={onNavigate}
						sx={{
							background: "linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)",
							color: "white",
							textTransform: "none",
							fontWeight: 500,
							py: 1.2,
							"&:hover": {
								background: "linear-gradient(135deg, #F7931E 0%, #FF6B35 100%)",
							},
						}}
					>
						เปิด Google Maps
					</Button>
				</Stack>
			</CardContent>
		</Card>
	);
}
