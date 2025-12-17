package config

import "os"

// Config holds the application configuration
type Config struct {
	Port              string
	Environment       string
	StravaClientID    string
	StravaClientSecret string
	StravaRedirectURI string
}

// Load reads configuration from environment variables
func Load() *Config {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	env := os.Getenv("ENVIRONMENT")
	if env == "" {
		env = "development"
	}

	stravaClientID := os.Getenv("STRAVA_CLIENT_ID")
	stravaClientSecret := os.Getenv("STRAVA_CLIENT_SECRET")
	stravaRedirectURI := os.Getenv("STRAVA_REDIRECT_URI")
	if stravaRedirectURI == "" {
		stravaRedirectURI = "http://localhost:4200"
	}

	return &Config{
		Port:               port,
		Environment:        env,
		StravaClientID:     stravaClientID,
		StravaClientSecret: stravaClientSecret,
		StravaRedirectURI:  stravaRedirectURI,
	}
}
