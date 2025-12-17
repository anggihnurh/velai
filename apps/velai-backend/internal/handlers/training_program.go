package handlers

import (
	"encoding/json"
	"sync"

	"github.com/gofiber/fiber/v2"
	"github.com/velai/backend/internal/models"
	"github.com/velai/backend/pkg/config"
)

// In-memory storage (replace with database later)
var (
	trainingProgramsStore = make(map[string]*models.TrainingProgram)
	storeMutex            sync.RWMutex
)

// SaveTrainingProgram saves or updates a user's training program
func SaveTrainingProgram(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var program models.TrainingProgram
		if err := json.Unmarshal(c.Body(), &program); err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "Invalid request body",
			})
		}

		// Validate that user_id is provided in the request body
		if program.UserID == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "user_id is required",
			})
		}

		storeMutex.Lock()
		trainingProgramsStore[program.UserID] = &program
		storeMutex.Unlock()

		return c.Status(fiber.StatusCreated).JSON(program)
	}
}

// GetTrainingProgram retrieves a user's training program
func GetTrainingProgram(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Get user_id from query parameter
		userID := c.Query("user_id")
		if userID == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": "user_id query parameter is required",
			})
		}

		storeMutex.RLock()
		program, exists := trainingProgramsStore[userID]
		storeMutex.RUnlock()

		if !exists {
			return c.JSON(nil)
		}

		return c.JSON(program)
	}
}

// UpdateTrainingProgram updates a user's training program
func UpdateTrainingProgram(cfg *config.Config) fiber.Handler {
	return func(c *fiber.Ctx) error {
		return SaveTrainingProgram(cfg)(c)
	}
}
