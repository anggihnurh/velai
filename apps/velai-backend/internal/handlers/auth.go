package handlers

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/url"

	"github.com/gofiber/fiber/v2"
	"github.com/velai/backend/pkg/config"
)

// StravaAuthURLResponse represents the response containing the Strava authorization URL
type StravaAuthURLResponse struct {
	URL string `json:"url"`
}

// ExchangeCodeRequest represents the request body for token exchange
type ExchangeCodeRequest struct {
	Code string `json:"code"`
}

// StravaTokenResponse represents the response from Strava token endpoint
type StravaTokenResponse struct {
	TokenType    string `json:"token_type"`
	ExpiresAt    int64  `json:"expires_at"`
	ExpiresIn    int    `json:"expires_in"`
	RefreshToken string `json:"refresh_token"`
	AccessToken  string `json:"access_token"`
	Athlete      struct {
		ID        int    `json:"id"`
		Username  string `json:"username"`
		Firstname string `json:"firstname"`
		Lastname  string `json:"lastname"`
	} `json:"athlete"`
}

// GetStravaAuthURL returns the Strava OAuth authorization URL
func GetStravaAuthURL(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Build the Strava authorization URL
		params := url.Values{}
		params.Add("client_id", cfg.StravaClientID)
		params.Add("redirect_uri", cfg.StravaRedirectURI)
		params.Add("response_type", "code")
		params.Add("scope", "read,activity:read_all")
		params.Add("approval_prompt", "force")

		authURL := "https://www.strava.com/oauth/authorize?" + params.Encode()

		// Return the URL as JSON
		return c.JSON(StravaAuthURLResponse{
			URL: authURL,
		})
	}
}

// ExchangeStravaToken exchanges the authorization code for an access token
func ExchangeStravaToken(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Parse request body
		var req ExchangeCodeRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Invalid request body",
			})
		}

		if req.Code == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Code is required",
			})
		}

		// Prepare token exchange request
		data := url.Values{}
		data.Set("client_id", cfg.StravaClientID)
		data.Set("client_secret", cfg.StravaClientSecret)
		data.Set("code", req.Code)
		data.Set("grant_type", "authorization_code")

		// Make request to Strava
		resp, err := http.Post(
			"https://www.strava.com/oauth/token",
			"application/x-www-form-urlencoded",
			bytes.NewBufferString(data.Encode()),
		)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to exchange token",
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

		// Check if token exchange was successful
		if resp.StatusCode != http.StatusOK {
			return c.Status(resp.StatusCode).Send(body)
		}

		// Parse Strava response
		var tokenResp StravaTokenResponse
		if err := json.Unmarshal(body, &tokenResp); err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to parse token response",
			})
		}

		// Return token response to frontend
		return c.JSON(tokenResp)
	}
}

// RefreshTokenRequest represents the request body for token refresh
type RefreshTokenRequest struct {
	RefreshToken string `json:"refresh_token"`
}

// RefreshTokenResponse represents the response from Strava token refresh endpoint
type RefreshTokenResponse struct {
	TokenType    string `json:"token_type"`
	ExpiresAt    int64  `json:"expires_at"`
	ExpiresIn    int    `json:"expires_in"`
	RefreshToken string `json:"refresh_token"`
	AccessToken  string `json:"access_token"`
}

// RefreshStravaToken refreshes an expired access token using refresh token
func RefreshStravaToken(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var req RefreshTokenRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Invalid request body",
			})
		}

		if req.RefreshToken == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Refresh token is required",
			})
		}

		// Prepare token refresh request
		data := url.Values{}
		data.Set("client_id", cfg.StravaClientID)
		data.Set("client_secret", cfg.StravaClientSecret)
		data.Set("refresh_token", req.RefreshToken)
		data.Set("grant_type", "refresh_token")

		// Make request to Strava
		resp, err := http.Post(
			"https://www.strava.com/oauth/token",
			"application/x-www-form-urlencoded",
			bytes.NewBufferString(data.Encode()),
		)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to refresh token",
			})
		}
		defer resp.Body.Close()

		body, err := io.ReadAll(resp.Body)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to read response",
			})
		}

		if resp.StatusCode != http.StatusOK {
			return c.Status(resp.StatusCode).Send(body)
		}

		// Note: Strava's refresh endpoint does NOT return athlete data
		// Frontend should preserve existing athlete data when updating tokens
		var tokenResp RefreshTokenResponse
		if err := json.Unmarshal(body, &tokenResp); err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": "Failed to parse token response",
			})
		}

		return c.JSON(tokenResp)
	}
}
