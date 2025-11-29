package api

import (
	"encoding/json"
	"net/http"

	"shabu-route/model"
	"shabu-route/service"

	"github.com/gin-gonic/gin"
)

// Request struct for recommend
type recReq struct {
	Origin      string `json:"origin" binding:"required"`
	Destination string `json:"destination" binding:"required"`
}

func RecommendationsHandler(c *gin.Context) {
	var req recReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	modes := []string{"driving", "walking", "transit", "bicycling"} // motorcycle not official - treat as driving or custom
	results := make(map[string]int)

	for _, m := range modes {
		raw, err := service.GetDistanceMatrix(req.Origin, req.Destination, m)
		if err != nil {
			continue
		}
		// parse duration in seconds
		var dm map[string]interface{}
		json.Unmarshal(raw, &dm)
		if rows, ok := dm["rows"].([]interface{}); ok && len(rows) > 0 {
			if elems, ok := rows[0].(map[string]interface{})["elements"].([]interface{}); ok && len(elems) > 0 {
				if duration, ok := elems[0].(map[string]interface{})["duration"].(map[string]interface{}); ok {
					if val, ok := duration["value"].(float64); ok {
						results[m] = int(val / 60) // minutes
					}
				}
			}
		}
	}

	// pick best (lowest minutes)
	best := ""
	bestMin := 99999
	for k, v := range results {
		if v < bestMin {
			best = k
			bestMin = v
		}
	}

	// Generate maps url for open-in-maps (default driving)
	mapURL := "https://www.google.com/maps/dir/?api=1&origin=" + req.Origin + "&destination=" + req.Destination + "&travelmode=" + best

	resp := model.RecommendResponse{
		Best:    best,
		Options: results,
		URL:     mapURL,
	}
	c.JSON(http.StatusOK, resp)
}
