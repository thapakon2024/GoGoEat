package service

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
)

func getGoogleKey() string {
	key := os.Getenv("GOOGLE_API_KEY")
	if key == "" {
		return "" // or panic if key is required
	}
	return key
}

// Simple wrapper for Places Text Search (can be replaced with Place Autocomplete)
func SearchPlaceByText(query string) ([]byte, error) {
	u := fmt.Sprintf("https://maps.googleapis.com/maps/api/place/textsearch/json?query=%s&key=%s", url.QueryEscape(query), getGoogleKey())
	resp, err := http.Get(u)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	return io.ReadAll(resp.Body)
}

// Directions API wrapper (mode: driving, walking, transit, bicycling)
func GetDirections(origin, destination, mode string) ([]byte, error) {
	u := fmt.Sprintf("https://maps.googleapis.com/maps/api/directions/json?origin=%s&destination=%s&mode=%s&key=%s",
		url.QueryEscape(origin), url.QueryEscape(destination), url.QueryEscape(mode), getGoogleKey())
	resp, err := http.Get(u)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	return io.ReadAll(resp.Body)
}

// Distance Matrix wrapper to get durations for multiple modes
func GetDistanceMatrix(origin, destination, mode string) ([]byte, error) {
	u := fmt.Sprintf("https://maps.googleapis.com/maps/api/distancematrix/json?origins=%s&destinations=%s&mode=%s&key=%s",
		url.QueryEscape(origin), url.QueryEscape(destination), url.QueryEscape(mode), getGoogleKey())
	resp, err := http.Get(u)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	return io.ReadAll(resp.Body)
}

// Helpers to parse JSON responses can be added below.
