package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"

	"github.com/gofiber/fiber/v2"
	"github.com/velai/backend/pkg/config"
)

// StravaActivity represents a single activity from Strava
type StravaActivity struct {
	ID                 int64   `json:"id"`
	Name               string  `json:"name"`
	Distance           float64 `json:"distance"`
	MovingTime         int     `json:"moving_time"`
	ElapsedTime        int     `json:"elapsed_time"`
	TotalElevationGain float64 `json:"total_elevation_gain"`
	Type               string  `json:"type"`
	SportType          string  `json:"sport_type"`
	StartDate          string  `json:"start_date"`
	StartDateLocal     string  `json:"start_date_local"`
	Timezone           string  `json:"timezone"`
	AverageSpeed       float64 `json:"average_speed"`
	MaxSpeed           float64 `json:"max_speed"`
	AverageCadence     float64 `json:"average_cadence"`
	AverageHeartrate   float64 `json:"average_heartrate"`
	MaxHeartrate       float64 `json:"max_heartrate"`
	Calories           float64 `json:"kilojoules"`
}

// GetStravaActivities fetches athlete activities from Strava API
func GetStravaActivities(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Get access token from Authorization header
		authHeader := c.Get("Authorization")
		if authHeader == "" {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "Missing authorization header",
			})
		}

		// Extract token (expecting "Bearer <token>")
		accessToken := authHeader
		if len(authHeader) > 7 && authHeader[:7] == "Bearer " {
			accessToken = authHeader[7:]
		}

		// Get query parameters for pagination
		page := c.QueryInt("page", 1)
		perPage := c.QueryInt("per_page", 30)

		// Build Strava API request
		stravaURL := fmt.Sprintf(
			"https://www.strava.com/api/v3/athlete/activities?page=%d&per_page=%d",
			page,
			perPage,
		)

		req, err := http.NewRequest("GET", stravaURL, nil)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to create request",
			})
		}

		req.Header.Set("Authorization", fmt.Sprintf("Bearer %s", accessToken))

		// Make request to Strava
		client := &http.Client{}
		resp, err := client.Do(req)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to fetch activities from Strava",
			})
		}
		defer resp.Body.Close()

		// Read response body
		body, err := io.ReadAll(resp.Body)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to read response",
			})
		}

		// Check for Strava API errors
		if resp.StatusCode != http.StatusOK {
			return c.Status(resp.StatusCode).JSON(fiber.Map{
				"error":   "Strava API error",
				"details": string(body),
			})
		}

		// Parse response
		var activities []StravaActivity
		if err := json.Unmarshal(body, &activities); err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to parse activities",
			})
		}

		return c.JSON(activities)
	}
}

// GetStravaActivityByID fetches a single activity by ID from Strava API
func GetStravaActivityByID(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Get activity ID from URL params
		activityID := c.Params("id")
		if activityID == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Activity ID is required",
			})
		}

		// Get access token from Authorization header
		authHeader := c.Get("Authorization")
		if authHeader == "" {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "Missing authorization header",
			})
		}

		// Extract token (expecting "Bearer <token>")
		accessToken := authHeader
		if len(authHeader) > 7 && authHeader[:7] == "Bearer " {
			accessToken = authHeader[7:]
		}

		// Build Strava API request
		stravaURL := fmt.Sprintf("https://www.strava.com/api/v3/activities/%s", activityID)

		req, err := http.NewRequest("GET", stravaURL, nil)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to create request",
			})
		}

		req.Header.Set("Authorization", fmt.Sprintf("Bearer %s", accessToken))

		// Make request to Strava
		client := &http.Client{}
		resp, err := client.Do(req)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to fetch activity from Strava",
			})
		}
		defer resp.Body.Close()

		// Read response body
		body, err := io.ReadAll(resp.Body)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to read response",
			})
		}

		// Check for Strava API errors
		if resp.StatusCode != http.StatusOK {
			return c.Status(resp.StatusCode).JSON(fiber.Map{
				"error":   "Strava API error",
				"details": string(body),
			})
		}

		// Return raw JSON from Strava API without parsing
		// This preserves all fields that Strava returns
		var activity map[string]interface{}
		if err := json.Unmarshal(body, &activity); err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to parse activity",
			})
		}

		return c.JSON(activity)
	}
}
