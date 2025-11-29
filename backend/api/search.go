package api

import (
	"encoding/json"
	"net/http"

	"shabu-route/service"

	"github.com/gin-gonic/gin"
)

func SearchPlaceHandler(c *gin.Context) {
	q := c.Query("query")
	if q == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "query is required"})
		return
	}

	raw, err := service.SearchPlaceByText(q)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	// Minimal parse: return raw result to frontend OR map it to model.PlaceResult
	var parsed map[string]interface{}
	json.Unmarshal(raw, &parsed)

	c.JSON(http.StatusOK, parsed)
}
