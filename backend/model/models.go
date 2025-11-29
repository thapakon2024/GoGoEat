package model

type PlaceResult struct {
	Name    string  `json:"name"`
	Lat     float64 `json:"lat"`
	Lng     float64 `json:"lng"`
	PlaceID string  `json:"place_id"`
	Address string  `json:"address,omitempty"`
}

type RouteResponse struct {
	Distance string `json:"distance"`
	Duration string `json:"duration"`
	Polyline string `json:"polyline,omitempty"`
}

type RecommendResponse struct {
	Best    string         `json:"best"`
	Options map[string]int `json:"options"` // duration minutes per mode
	URL     string         `json:"url"`
}
