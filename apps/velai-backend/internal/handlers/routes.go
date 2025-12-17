package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/velai/backend/pkg/config"
)

// RegisterRoutes sets up all API routes
func RegisterRoutes(app *fiber.App, cfg *config.Config) {
	// API routes
	api := app.Group("/api")

	api.Get("/health", HealthCheck)
	api.Get("/", Home)

	// Auth routes
	api.Get("/auth/strava", GetStravaAuthURL(cfg))
	api.Post("/auth/strava/callback", ExchangeStravaToken(cfg))
	api.Post("/auth/strava/refresh", RefreshStravaToken(cfg))

	// Strava data routes
	api.Get("/strava/activities", GetStravaActivities(cfg))
	api.Get("/strava/activities/:id", GetStravaActivityByID(cfg))

	// Training program routes
	api.Post("/training-program", SaveTrainingProgram(cfg))
	api.Get("/training-program", GetTrainingProgram(cfg))
	api.Put("/training-program", UpdateTrainingProgram(cfg))
}

// HealthCheck returns the health status of the API
func HealthCheck(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{
		"status":  "healthy",
		"service": "velai-backend",
	})
}

// Home returns a welcome message
func Home(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{
		"message": "Welcome to Velai Backend API",
		"version": "1.0.0",
	})
}
