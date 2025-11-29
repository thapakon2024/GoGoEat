package api

import "github.com/gin-gonic/gin"

func RegisterRoutes(router *gin.Engine) {
	api := router.Group("/api")
	{
		api.GET("/search", SearchPlaceHandler)
		api.POST("/recommend", RecommendationsHandler)
	}
}