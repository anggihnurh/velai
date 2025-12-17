package models

type SportType string

const (
	SportCycling SportType = "cycling"
	SportRunning SportType = "running"
	SportBoth    SportType = "both"
)

type WorkoutType string

const (
	WorkoutEasy     WorkoutType = "easy"
	WorkoutInterval WorkoutType = "interval"
	WorkoutTempo    WorkoutType = "tempo"
	WorkoutHill     WorkoutType = "hill"
	WorkoutLong     WorkoutType = "long"
	WorkoutRest     WorkoutType = "rest"
	WorkoutCadence  WorkoutType = "cadence"
)

type DailyWorkout struct {
	Type      WorkoutType `json:"type"`
	Duration  int         `json:"duration"`  // in minutes
	Intensity string      `json:"intensity"` // e.g., "Zone 2", "Easy pace"
	Notes     string      `json:"notes"`
}

type WeeklyPlan struct {
	Monday    DailyWorkout `json:"monday"`
	Tuesday   DailyWorkout `json:"tuesday"`
	Wednesday DailyWorkout `json:"wednesday"`
	Thursday  DailyWorkout `json:"thursday"`
	Friday    DailyWorkout `json:"friday"`
	Saturday  DailyWorkout `json:"saturday"`
	Sunday    DailyWorkout `json:"sunday"`
}

type CyclingZones struct {
	FTP   int   `json:"ftp"`
	Zone1 []int `json:"zone1"` // [min, max]
	Zone2 []int `json:"zone2"`
	Zone3 []int `json:"zone3"`
	Zone4 []int `json:"zone4"`
	Zone5 []int `json:"zone5"`
}

type RunningZones struct {
	EasyPace     string `json:"easy_pace"` // e.g., "5:30-6:00"
	TempoPace    string `json:"tempo_pace"`
	IntervalPace string `json:"interval_pace"`
}

type TrainingProgram struct {
	UserID       string        `json:"user_id"`
	Sport        SportType     `json:"sport"`
	CyclingPlan  *WeeklyPlan   `json:"cycling_plan,omitempty"`
	RunningPlan  *WeeklyPlan   `json:"running_plan,omitempty"`
	CyclingZones *CyclingZones `json:"cycling_zones,omitempty"`
	RunningZones *RunningZones `json:"running_zones,omitempty"`
	Goal         string        `json:"goal"`
	TargetEvent  string        `json:"target_event"`
	WeeklyVolume int           `json:"weekly_volume"` // in hours
}
