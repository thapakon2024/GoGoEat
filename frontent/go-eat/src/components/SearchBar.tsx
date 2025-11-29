import { useState } from "react";
import {
	TextField,
	Autocomplete,
	CircularProgress,
	Box,
	InputAdornment,
	IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import ClearIcon from "@mui/icons-material/Clear";
import type { SearchResult } from "../types";
import {
	searchPlaces,
	getCurrentLocation,
} from "../services/googleMapsService";

interface SearchBarProps {
	onSelectLocation: (location: SearchResult) => void;
	label?: string;
	placeholder?: string;
}

export default function SearchBar({
	onSelectLocation,
	label = "ค้นหาสถานที่",
	placeholder = 'พิมพ์ชื่อร้าน เช่น "Shabushi Central"',
}: SearchBarProps) {
	const [inputValue, setInputValue] = useState("");
	const [options, setOptions] = useState<SearchResult[]>([]);
	const [loading, setLoading] = useState(false);
	const [searchTimeout, setSearchTimeout] = useState<number | null>(null);

	const handleInputChange = (
		_event: React.SyntheticEvent,
		newInputValue: string,
	) => {
		setInputValue(newInputValue);

		// Clear previous timeout
		if (searchTimeout) {
			clearTimeout(searchTimeout);
		}

		// ถ้าไม่มีข้อความ ให้ล้าง options
		if (!newInputValue.trim()) {
			setOptions([]);
			return;
		}

		// Debounce search - รอ 500ms หลังจากหยุดพิมพ์
		const timeout = setTimeout(async () => {
			setLoading(true);
			try {
				const results = await searchPlaces(newInputValue);
				setOptions(results);
			} catch (error) {
				console.error("Search error:", error);
				setOptions([]);
			} finally {
				setLoading(false);
			}
		}, 500);

		setSearchTimeout(timeout);
	};

	const handleSelectOption = (
		_event: React.SyntheticEvent,
		value: string | SearchResult | null,
	) => {
		if (value && typeof value !== "string") {
			onSelectLocation(value);
		}
	};

	const handleUseCurrentLocation = async () => {
		setLoading(true);
		try {
			const location = await getCurrentLocation();
			const result: SearchResult = {
				placeId: "current-location",
				name: "ตำแหน่งปัจจุบันของคุณ",
				address: `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
				location,
			};
			onSelectLocation(result);
			setInputValue(result.name);
		} catch (error) {
			console.error("Get current location error:", error);
			alert("ไม่สามารถเข้าถึงตำแหน่งของคุณได้ กรุณาอนุญาตการเข้าถึงตำแหน่ง");
		} finally {
			setLoading(false);
		}
	};

	const handleClear = () => {
		setInputValue("");
		setOptions([]);
	};

	return (
		<Box sx={{ width: "100%" }}>
			<Autocomplete
				freeSolo
				options={options}
				loading={loading}
				inputValue={inputValue}
				onInputChange={handleInputChange}
				onChange={handleSelectOption}
				getOptionLabel={(option) =>
					typeof option === "string"
						? option
						: `${option.name} - ${option.address}`
				}
				renderOption={(props, option) => {
					const { key, ...otherProps } = props;
					return (
						<Box component="li" key={key || option.placeId} {...otherProps}>
							<Box>
								<Box sx={{ fontWeight: "bold" }}>{option.name}</Box>
								<Box sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
									{option.address}
								</Box>
							</Box>
						</Box>
					);
				}}
				renderInput={(params) => (
					<TextField
						{...params}
						label={label}
						placeholder={placeholder}
						slotProps={{
							input: {
								...params.InputProps,
								startAdornment: (
									<InputAdornment position="start">
										<SearchIcon />
									</InputAdornment>
								),
								endAdornment: (
									<>
										{loading ? (
											<CircularProgress color="inherit" size={20} />
										) : null}
										{inputValue && (
											<InputAdornment position="end">
												<IconButton
													onClick={handleClear}
													edge="end"
													size="small"
													title="ล้างการค้นหา"
												>
													<ClearIcon fontSize="small" />
												</IconButton>
											</InputAdornment>
										)}
										<InputAdornment position="end">
											<IconButton
												onClick={handleUseCurrentLocation}
												edge="end"
												color="primary"
												title="ใช้ตำแหน่งปัจจุบัน"
											>
												<MyLocationIcon />
											</IconButton>
										</InputAdornment>
										{params.InputProps.endAdornment}
									</>
								),
							},
						}}
					/>
				)}
			/>
		</Box>
	);
}
