# PROMPT IMPLEMENTASI: CRUD Table Priority Actions dengan Backend Integration

## 📋 OVERVIEW
Implementasikan sistem CRUD (Create, Read, Update, Delete) lengkap untuk Priority Actions dengan integrasi backend dan database. Semua data harus tersimpan di database dan dapat diakses melalui API.

---

## 🎯 REQUIREMENTS

### 1. FRONTEND REQUIREMENTS

#### 1.1 Routing
- Install dan setup `react-router-dom` (sudah ada di dependencies)
- Route `/` → Dashboard utama (halaman yang sudah ada)
- Route `/content/priority-actions` → Halaman CRUD Table untuk mengelola Priority Actions
- Tambahkan navigation link di Header untuk akses ke Content Manager

#### 1.2 Halaman CRUD Table (`/content/priority-actions`)
**Layout:**
- Header section dengan:
  - Title: "Priority Actions Manager"
  - Subtitle: "Manage and configure priority actions for dashboard"
  - Button: "+ Add New Action" (gradient violet-cyan seperti di dashboard)
  - Search bar (optional, untuk filter)
- Table dengan kolom:
  - **No** (order number)
  - **Icon** (preview icon yang dipilih)
  - **Title** (judul action)
  - **Priority** (badge: Critical, High, Medium dengan color coding)
  - **Impact** (Expected Impact: Critical, High, Medium, Low)
  - **Effort** (Required Effort: Low, Medium, High)
  - **Mentions** (number)
  - **Sentiment** (number dengan color: red jika negatif, green jika positif)
  - **Trend** (badge: increasing, decreasing, stable)
  - **Status** (Not Started, In Progress, Completed dengan badge)
  - **Actions** (Edit button, Delete button, Duplicate button)

**Design Style:**
- Menggunakan design system yang sama dengan dashboard:
  - Background: `bg-gradient-to-br from-slate-50 via-white to-slate-50`
  - Cards: `rounded-2xl bg-white border border-slate-200 shadow-sm`
  - Buttons: Gradient `from-violet-500 to-cyan-500` untuk primary actions
  - Colors: Violet-cyan gradient scheme
  - Typography: `text-slate-900` untuk headings, `text-slate-600` untuk descriptions
  - Spacing: Consistent dengan dashboard (gap-6, p-6, mb-6, etc.)

#### 1.3 Form Create/Edit (Modal/Dialog)
**Menggunakan Radix UI Dialog** dari `src/components/ui/dialog.tsx`

**Form Fields (Semua harus bisa di-CRUD):**

**Section 1: Basic Information**
- **Icon Selection**: 
  - Dropdown/Select dengan preview icon
  - Options: Package, MessageSquare, Zap, AlertTriangle, Target, dan icon lucide-react lainnya
  - Preview icon di sebelah dropdown
- **Title**: Text input (required, min 3 karakter)
- **Description**: Textarea (required, min 10 karakter)
- **Priority**: Select dropdown (Critical, High, Medium) dengan color indicator

**Section 2: Impact & Effort**
- **Expected Impact**: Select dropdown (Critical, High, Medium, Low)
- **Required Effort**: Select dropdown (Low, Medium, High)

**Section 3: Metrics**
- **Mentions**: Number input (required, min: 0, type: number)
- **Sentiment**: Number input (required, range: -1.0 to 1.0, step: 0.01, type: number)
- **Trend**: Select dropdown (increasing, decreasing, stable)

**Section 4: AI Recommendation**
- **AI Recommendation**: Textarea (required, min 10 karakter)

**Form Validation:**
- Real-time validation dengan error messages
- Required fields harus ditandai dengan asterisk (*)
- Number validation untuk Mentions dan Sentiment
- Submit button disabled jika form invalid

**Form Actions:**
- Cancel button (outline style)
- Save button (gradient violet-cyan, disabled jika invalid)

#### 1.4 Functionality
- **Create**: Button "Add New Action" → Buka form modal (empty form)
- **Read**: Table menampilkan semua data dari API
- **Update**: Button Edit → Buka form modal (pre-filled dengan data existing)
- **Delete**: Button Delete → Konfirmasi dengan Alert Dialog → Hapus dari database
- **Duplicate**: Button Duplicate → Buka form modal dengan data yang sama (id baru)
- **Loading States**: Show loading spinner saat fetch/create/update/delete
- **Error Handling**: Show error toast (menggunakan sonner) jika operasi gagal
- **Success Feedback**: Show success toast setelah operasi berhasil

#### 1.5 Integration dengan Dashboard
- Komponen `ActionRecommendations` harus fetch data dari API (bukan hardcoded)
- Data yang di-update di CRUD table harus langsung ter-reflect di dashboard
- Gunakan state management (Context API atau custom hook) untuk sync data

---

### 2. BACKEND REQUIREMENTS

#### 2.1 Database Schema

**Database:** `naradai`  
**Collection:** `priority_actions`

**MongoDB Collection Structure:**

```javascript
{
  "_id": ObjectId("..."),
  "priority": "critical" | "high" | "medium",
  "title": "Address Packaging Complaints",
  "description": "23% increase in negative mentions...",
  "impact": "Critical" | "High" | "Medium" | "Low",
  "effort": "Low" | "Medium" | "High",
  "recommendation": "Contact logistics team...",
  "mentions": 1847,
  "sentiment": -0.68,  // float64, range: -1.0 to 1.0
  "trend": "increasing" | "decreasing" | "stable",
  "icon": "Package",
  "status": "not-started" | "in-progress" | "completed",
  "created_at": ISODate("2024-01-01T00:00:00Z"),
  "updated_at": ISODate("2024-01-01T00:00:00Z")
}
```

**Indexes:**
```javascript
// Create indexes
db.priority_actions.createIndex({ "priority": 1 });
db.priority_actions.createIndex({ "status": 1 });
db.priority_actions.createIndex({ "created_at": -1 });
```

**Validation Rules:**
- `priority`: Required, enum: ["critical", "high", "medium"]
- `title`: Required, string, max 255 characters
- `description`: Required, string
- `impact`: Required, enum: ["Critical", "High", "Medium", "Low"]
- `effort`: Required, enum: ["Low", "Medium", "High"]
- `recommendation`: Required, string
- `mentions`: Required, integer >= 0
- `sentiment`: Required, float64, range: -1.0 to 1.0
- `trend`: Required, enum: ["increasing", "decreasing", "stable"]
- `icon`: Required, string
- `status`: Optional, default: "not-started", enum: ["not-started", "in-progress", "completed"]
- `created_at`: Auto-generated on create
- `updated_at`: Auto-updated on update

#### 2.2 API Endpoints

**Base URL:** `/api/v1/priority-actions`

**1. GET `/api/v1/priority-actions`**
- **Description**: Get all priority actions
- **Method**: GET
- **Query Parameters** (optional):
  - `priority`: Filter by priority (critical, high, medium)
  - `status`: Filter by status (not-started, in-progress, completed)
  - `limit`: Limit results (default: 100)
  - `offset`: Pagination offset (default: 0)
- **Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "priority": "critical",
      "title": "Address Packaging Complaints",
      "description": "23% increase in negative mentions...",
      "impact": "High",
      "effort": "Medium",
      "recommendation": "Contact logistics team...",
      "mentions": 1847,
      "sentiment": -0.68,
      "trend": "increasing",
      "icon": "Package",
      "status": "not-started",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 3
}
```

**2. GET `/api/v1/priority-actions/:id`**
- **Description**: Get single priority action by ID
- **Method**: GET
- **URL Parameter**: `id` (MongoDB ObjectID as string)
- **Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "priority": "critical",
    "title": "Address Packaging Complaints",
    ...
  }
}
```

**3. POST `/api/v1/priority-actions`**
- **Description**: Create new priority action
- **Method**: POST
- **Request Body:**
```json
{
  "priority": "critical",
  "title": "New Action Title",
  "description": "Action description",
  "impact": "High",
  "effort": "Medium",
  "recommendation": "AI recommendation text",
  "mentions": 1000,
  "sentiment": -0.5,
  "trend": "increasing",
  "icon": "Package",
  "status": "not-started"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Priority action created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    ...
  }
}
```

**4. PUT `/api/v1/priority-actions/:id`**
- **Description**: Update existing priority action
- **Method**: PUT
- **URL Parameter**: `id` (MongoDB ObjectID as string)
- **Request Body:** (sama seperti POST, semua fields optional kecuali yang ingin di-update)
- **Response:**
```json
{
  "success": true,
  "message": "Priority action updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    ...
  }
}
```

**5. DELETE `/api/v1/priority-actions/:id`**
- **Description**: Delete priority action
- **Method**: DELETE
- **URL Parameter**: `id` (MongoDB ObjectID as string)
- **Response:**
```json
{
  "success": true,
  "message": "Priority action deleted successfully"
}
```

**Error Response Format:**
```json
{
  "success": false,
  "error": "Error message",
  "details": {}
}
```

#### 2.3 Backend Technology Stack

**Technology:**
- **Language**: Golang (Go 1.21+)
- **Framework**: Gin atau Echo (recommended: Gin)
- **Database**: MongoDB
- **Database Name**: `naradai`
- **Collection**: `priority_actions`
- **MongoDB Driver**: Official MongoDB Go Driver (`go.mongodb.org/mongo-driver`)
- **Validation**: `github.com/go-playground/validator/v10`
- **CORS**: Gin CORS middleware atau Echo CORS middleware
- **Environment**: Use `.env` file dengan `godotenv` package

**Project Structure (Golang):**
```
backend/
├── cmd/
│   └── server/
│       └── main.go                 # Application entry point
├── internal/
│   ├── config/
│   │   └── config.go              # Configuration management
│   ├── models/
│   │   └── priority_action.go     # Data models
│   ├── repository/
│   │   └── priority_action.go    # Database operations
│   ├── service/
│   │   └── priority_action.go    # Business logic
│   ├── handler/
│   │   └── priority_action.go    # HTTP handlers
│   └── middleware/
│       ├── cors.go                # CORS middleware
│       └── error_handler.go       # Error handling middleware
├── pkg/
│   └── response/
│       └── response.go            # Standard API response format
├── go.mod
├── go.sum
└── .env                           # Environment variables
```

**Required Go Packages:**
```go
// go.mod dependencies
require (
    github.com/gin-gonic/gin v1.9.1
    go.mongodb.org/mongo-driver v1.13.1
    github.com/go-playground/validator/v10 v10.16.0
    github.com/joho/godotenv v1.5.1
    github.com/gin-contrib/cors v1.5.0
)
```

**Environment Variables (.env):**
```env
# Server Configuration
PORT=8080
GIN_MODE=debug  # or release for production

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=naradai

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
CORS_ALLOWED_METHODS=GET,POST,PUT,DELETE,OPTIONS
CORS_ALLOWED_HEADERS=Content-Type,Authorization
```

**Golang Model Structure:**
```go
// internal/models/priority_action.go
package models

import (
    "time"
    "go.mongodb.org/mongo-driver/bson/primitive"
)

type Priority string
const (
    PriorityCritical Priority = "critical"
    PriorityHigh     Priority = "high"
    PriorityMedium   Priority = "medium"
)

type Impact string
const (
    ImpactCritical Impact = "Critical"
    ImpactHigh     Impact = "High"
    ImpactMedium   Impact = "Medium"
    ImpactLow      Impact = "Low"
)

type Effort string
const (
    EffortLow    Effort = "Low"
    EffortMedium Effort = "Medium"
    EffortHigh   Effort = "High"
)

type Trend string
const (
    TrendIncreasing Trend = "increasing"
    TrendDecreasing Trend = "decreasing"
    TrendStable     Trend = "stable"
)

type Status string
const (
    StatusNotStarted Status = "not-started"
    StatusInProgress Status = "in-progress"
    StatusCompleted  Status = "completed"
)

type PriorityAction struct {
    ID            primitive.ObjectID `json:"id" bson:"_id,omitempty"`
    Priority      Priority           `json:"priority" bson:"priority" validate:"required,oneof=critical high medium"`
    Title         string             `json:"title" bson:"title" validate:"required,min=3,max=255"`
    Description   string             `json:"description" bson:"description" validate:"required,min=10"`
    Impact        Impact             `json:"impact" bson:"impact" validate:"required,oneof=Critical High Medium Low"`
    Effort        Effort             `json:"effort" bson:"effort" validate:"required,oneof=Low Medium High"`
    Recommendation string            `json:"recommendation" bson:"recommendation" validate:"required,min=10"`
    Mentions      int                `json:"mentions" bson:"mentions" validate:"required,min=0"`
    Sentiment     float64            `json:"sentiment" bson:"sentiment" validate:"required,min=-1,max=1"`
    Trend         Trend              `json:"trend" bson:"trend" validate:"required,oneof=increasing decreasing stable"`
    Icon          string             `json:"icon" bson:"icon" validate:"required"`
    Status        Status             `json:"status" bson:"status" validate:"omitempty,oneof=not-started in-progress completed"`
    CreatedAt     time.Time          `json:"created_at" bson:"created_at"`
    UpdatedAt     time.Time          `json:"updated_at" bson:"updated_at"`
}

// Convert ObjectID to string for JSON response
func (pa *PriorityAction) ToResponse() map[string]interface{} {
    return map[string]interface{}{
        "id":            pa.ID.Hex(),
        "priority":      pa.Priority,
        "title":         pa.Title,
        "description":   pa.Description,
        "impact":        pa.Impact,
        "effort":        pa.Effort,
        "recommendation": pa.Recommendation,
        "mentions":      pa.Mentions,
        "sentiment":     pa.Sentiment,
        "trend":         pa.Trend,
        "icon":          pa.Icon,
        "status":        pa.Status,
        "created_at":    pa.CreatedAt.Format(time.RFC3339),
        "updated_at":    pa.UpdatedAt.Format(time.RFC3339),
    }
}
```

**API Response Format (Standard):**
```go
// pkg/response/response.go
package response

type Response struct {
    Success bool        `json:"success"`
    Data    interface{} `json:"data,omitempty"`
    Message string      `json:"message,omitempty"`
    Error   string      `json:"error,omitempty"`
    Total   int64       `json:"total,omitempty"`
}

func Success(data interface{}, message string) Response {
    return Response{
        Success: true,
        Data:    data,
        Message: message,
    }
}

func Error(err string) Response {
    return Response{
        Success: false,
        Error:   err,
    }
}
```

#### 2.4 Golang Implementation Examples

**Example: Configuration (`internal/config/config.go`)**
```go
package config

import (
    "os"
    "strings"
)

type Config struct {
    Port              string
    GinMode           string
    MongoDBURI        string
    MongoDBDatabase   string
    CORSAllowedOrigins []string
    CORSAllowedMethods []string
    CORSAllowedHeaders []string
}

func Load() *Config {
    return &Config{
        Port:            getEnv("PORT", "8080"),
        GinMode:         getEnv("GIN_MODE", "debug"),
        MongoDBURI:      getEnv("MONGODB_URI", "mongodb://localhost:27017"),
        MongoDBDatabase: getEnv("MONGODB_DATABASE", "naradai"),
        CORSAllowedOrigins: strings.Split(getEnv("CORS_ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173"), ","),
        CORSAllowedMethods: strings.Split(getEnv("CORS_ALLOWED_METHODS", "GET,POST,PUT,DELETE,OPTIONS"), ","),
        CORSAllowedHeaders: strings.Split(getEnv("CORS_ALLOWED_HEADERS", "Content-Type,Authorization"), ","),
    }
}

func getEnv(key, defaultValue string) string {
    if value := os.Getenv(key); value != "" {
        return value
    }
    return defaultValue
}
```

**Example: Repository Layer (`internal/repository/priority_action.go`)**
```go
package repository

import (
    "context"
    "time"
    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/bson/primitive"
    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
    "your-project/internal/models"
)

type PriorityActionRepository struct {
    collection *mongo.Collection
}

func NewPriorityActionRepository(db *mongo.Database) *PriorityActionRepository {
    return &PriorityActionRepository{
        collection: db.Collection("priority_actions"),
    }
}

func (r *PriorityActionRepository) Create(ctx context.Context, action *models.PriorityAction) error {
    action.ID = primitive.NewObjectID()
    action.CreatedAt = time.Now()
    action.UpdatedAt = time.Now()
    if action.Status == "" {
        action.Status = models.StatusNotStarted
    }
    
    _, err := r.collection.InsertOne(ctx, action)
    return err
}

func (r *PriorityActionRepository) GetAll(ctx context.Context, filter bson.M, limit, offset int64) ([]models.PriorityAction, int64, error) {
    // Get total count
    total, err := r.collection.CountDocuments(ctx, filter)
    if err != nil {
        return nil, 0, err
    }
    
    // Get documents with pagination
    opts := options.Find().
        SetLimit(limit).
        SetSkip(offset).
        SetSort(bson.D{{Key: "created_at", Value: -1}})
    
    cursor, err := r.collection.Find(ctx, filter, opts)
    if err != nil {
        return nil, 0, err
    }
    defer cursor.Close(ctx)
    
    var actions []models.PriorityAction
    if err = cursor.All(ctx, &actions); err != nil {
        return nil, 0, err
    }
    
    return actions, total, nil
}

func (r *PriorityActionRepository) GetByID(ctx context.Context, id string) (*models.PriorityAction, error) {
    objectID, err := primitive.ObjectIDFromHex(id)
    if err != nil {
        return nil, err
    }
    
    var action models.PriorityAction
    err = r.collection.FindOne(ctx, bson.M{"_id": objectID}).Decode(&action)
    if err != nil {
        return nil, err
    }
    
    return &action, nil
}

func (r *PriorityActionRepository) Update(ctx context.Context, id string, action *models.PriorityAction) error {
    objectID, err := primitive.ObjectIDFromHex(id)
    if err != nil {
        return err
    }
    
    action.UpdatedAt = time.Now()
    update := bson.M{
        "$set": bson.M{
            "priority":      action.Priority,
            "title":         action.Title,
            "description":   action.Description,
            "impact":        action.Impact,
            "effort":        action.Effort,
            "recommendation": action.Recommendation,
            "mentions":      action.Mentions,
            "sentiment":     action.Sentiment,
            "trend":         action.Trend,
            "icon":          action.Icon,
            "status":        action.Status,
            "updated_at":    action.UpdatedAt,
        },
    }
    
    _, err = r.collection.UpdateOne(ctx, bson.M{"_id": objectID}, update)
    return err
}

func (r *PriorityActionRepository) Delete(ctx context.Context, id string) error {
    objectID, err := primitive.ObjectIDFromHex(id)
    if err != nil {
        return err
    }
    
    _, err = r.collection.DeleteOne(ctx, bson.M{"_id": objectID})
    return err
}
```

**Example: Service Layer (`internal/service/priority_action.go`)**
```go
package service

import (
    "context"
    "fmt"
    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"
    "github.com/go-playground/validator/v10"
    "your-project/internal/models"
    "your-project/internal/repository"
)

type PriorityActionService struct {
    repo      *repository.PriorityActionRepository
    validator *validator.Validate
}

func NewPriorityActionService(repo *repository.PriorityActionRepository) *PriorityActionService {
    return &PriorityActionService{
        repo:      repo,
        validator: validator.New(),
    }
}

func (s *PriorityActionService) Validate(action *models.PriorityAction) error {
    return s.validator.Struct(action)
}

func (s *PriorityActionService) Create(ctx context.Context, action *models.PriorityAction) error {
    if err := s.Validate(action); err != nil {
        return fmt.Errorf("validation failed: %w", err)
    }
    return s.repo.Create(ctx, action)
}

func (s *PriorityActionService) GetAll(ctx context.Context, filter bson.M, limit, offset int64) ([]models.PriorityAction, int64, error) {
    return s.repo.GetAll(ctx, filter, limit, offset)
}

func (s *PriorityActionService) GetByID(ctx context.Context, id string) (*models.PriorityAction, error) {
    return s.repo.GetByID(ctx, id)
}

func (s *PriorityActionService) Update(ctx context.Context, id string, action *models.PriorityAction) error {
    if err := s.Validate(action); err != nil {
        return fmt.Errorf("validation failed: %w", err)
    }
    
    // Check if exists
    _, err := s.repo.GetByID(ctx, id)
    if err != nil {
        if err == mongo.ErrNoDocuments {
            return fmt.Errorf("priority action not found")
        }
        return err
    }
    
    return s.repo.Update(ctx, id, action)
}

func (s *PriorityActionService) Delete(ctx context.Context, id string) error {
    // Check if exists
    _, err := s.repo.GetByID(ctx, id)
    if err != nil {
        if err == mongo.ErrNoDocuments {
            return fmt.Errorf("priority action not found")
        }
        return err
    }
    
    return s.repo.Delete(ctx, id)
}
```

**Example: Handler Layer (`internal/handler/priority_action.go`)**
```go
package handler

import (
    "net/http"
    "strconv"
    "github.com/gin-gonic/gin"
    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"
    "your-project/internal/models"
    "your-project/internal/service"
    "your-project/pkg/response"
)

type PriorityActionHandler struct {
    service *service.PriorityActionService
}

func NewPriorityActionHandler(svc *service.PriorityActionService) *PriorityActionHandler {
    return &PriorityActionHandler{service: svc}
}

// GetAll handles GET /api/v1/priority-actions
func (h *PriorityActionHandler) GetAll(c *gin.Context) {
    // Parse query parameters
    priority := c.Query("priority")
    status := c.Query("status")
    limit, _ := strconv.ParseInt(c.DefaultQuery("limit", "100"), 10, 64)
    offset, _ := strconv.ParseInt(c.DefaultQuery("offset", "0"), 10, 64)
    
    // Build filter
    filter := bson.M{}
    if priority != "" {
        filter["priority"] = priority
    }
    if status != "" {
        filter["status"] = status
    }
    
    actions, total, err := h.service.GetAll(c.Request.Context(), filter, limit, offset)
    if err != nil {
        c.JSON(http.StatusInternalServerError, response.Error("Failed to fetch priority actions"))
        return
    }
    
    // Convert to response format
    data := make([]map[string]interface{}, len(actions))
    for i, action := range actions {
        data[i] = action.ToResponse()
    }
    
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "data":    data,
        "total":   total,
    })
}

// GetByID handles GET /api/v1/priority-actions/:id
func (h *PriorityActionHandler) GetByID(c *gin.Context) {
    id := c.Param("id")
    
    action, err := h.service.GetByID(c.Request.Context(), id)
    if err != nil {
        if err == mongo.ErrNoDocuments {
            c.JSON(http.StatusNotFound, response.Error("Priority action not found"))
            return
        }
        c.JSON(http.StatusInternalServerError, response.Error("Failed to fetch priority action"))
        return
    }
    
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "data":    action.ToResponse(),
    })
}

// Create handles POST /api/v1/priority-actions
func (h *PriorityActionHandler) Create(c *gin.Context) {
    var action models.PriorityAction
    if err := c.ShouldBindJSON(&action); err != nil {
        c.JSON(http.StatusBadRequest, response.Error("Invalid request body: "+err.Error()))
        return
    }
    
    // Validate
    if err := h.service.Validate(&action); err != nil {
        c.JSON(http.StatusBadRequest, response.Error("Validation failed: "+err.Error()))
        return
    }
    
    if err := h.service.Create(c.Request.Context(), &action); err != nil {
        c.JSON(http.StatusInternalServerError, response.Error("Failed to create priority action"))
        return
    }
    
    c.JSON(http.StatusCreated, gin.H{
        "success": true,
        "message": "Priority action created successfully",
        "data":    action.ToResponse(),
    })
}

// Update handles PUT /api/v1/priority-actions/:id
func (h *PriorityActionHandler) Update(c *gin.Context) {
    id := c.Param("id")
    
    var action models.PriorityAction
    if err := c.ShouldBindJSON(&action); err != nil {
        c.JSON(http.StatusBadRequest, response.Error("Invalid request body: "+err.Error()))
        return
    }
    
    // Validate
    if err := h.service.Validate(&action); err != nil {
        c.JSON(http.StatusBadRequest, response.Error("Validation failed: "+err.Error()))
        return
    }
    
    if err := h.service.Update(c.Request.Context(), id, &action); err != nil {
        if err == mongo.ErrNoDocuments {
            c.JSON(http.StatusNotFound, response.Error("Priority action not found"))
            return
        }
        c.JSON(http.StatusInternalServerError, response.Error("Failed to update priority action"))
        return
    }
    
    // Fetch updated action
    updatedAction, _ := h.service.GetByID(c.Request.Context(), id)
    
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "message": "Priority action updated successfully",
        "data":    updatedAction.ToResponse(),
    })
}

// Delete handles DELETE /api/v1/priority-actions/:id
func (h *PriorityActionHandler) Delete(c *gin.Context) {
    id := c.Param("id")
    
    if err := h.service.Delete(c.Request.Context(), id); err != nil {
        if err == mongo.ErrNoDocuments {
            c.JSON(http.StatusNotFound, response.Error("Priority action not found"))
            return
        }
        c.JSON(http.StatusInternalServerError, response.Error("Failed to delete priority action"))
        return
    }
    
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "message": "Priority action deleted successfully",
    })
}
```

**Example: Main Application (`cmd/server/main.go`)**
```go
package main

import (
    "context"
    "log"
    "os"
    "os/signal"
    "syscall"
    "time"
    
    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
    "github.com/joho/godotenv"
    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
    
    "your-project/internal/config"
    "your-project/internal/handler"
    "your-project/internal/repository"
    "your-project/internal/service"
)

func main() {
    // Load environment variables
    if err := godotenv.Load(); err != nil {
        log.Println("No .env file found")
    }
    
    // Load configuration
    cfg := config.Load()
    
    // Connect to MongoDB
    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()
    
    client, err := mongo.Connect(ctx, options.Client().ApplyURI(cfg.MongoDBURI))
    if err != nil {
        log.Fatal("Failed to connect to MongoDB:", err)
    }
    defer client.Disconnect(ctx)
    
    // Ping database
    if err := client.Ping(ctx, nil); err != nil {
        log.Fatal("Failed to ping MongoDB:", err)
    }
    
    db := client.Database(cfg.MongoDBDatabase)
    
    // Initialize layers
    repo := repository.NewPriorityActionRepository(db)
    svc := service.NewPriorityActionService(repo)
    h := handler.NewPriorityActionHandler(svc)
    
    // Setup Gin router
    if cfg.GinMode == "release" {
        gin.SetMode(gin.ReleaseMode)
    }
    
    router := gin.Default()
    
    // CORS middleware
    router.Use(cors.New(cors.Config{
        AllowOrigins:     cfg.CORSAllowedOrigins,
        AllowMethods:     cfg.CORSAllowedMethods,
        AllowHeaders:     cfg.CORSAllowedHeaders,
        AllowCredentials: true,
    }))
    
    // Health check
    router.GET("/health", func(c *gin.Context) {
        c.JSON(200, gin.H{"status": "ok"})
    })
    
    // API routes
    api := router.Group("/api/v1")
    {
        api.GET("/priority-actions", h.GetAll)
        api.GET("/priority-actions/:id", h.GetByID)
        api.POST("/priority-actions", h.Create)
        api.PUT("/priority-actions/:id", h.Update)
        api.DELETE("/priority-actions/:id", h.Delete)
    }
    
    // Start server
    srv := &http.Server{
        Addr:    ":" + cfg.Port,
        Handler: router,
    }
    
    // Graceful shutdown
    go func() {
        if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
            log.Fatal("Failed to start server:", err)
        }
    }()
    
    // Wait for interrupt signal
    quit := make(chan os.Signal, 1)
    signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
    <-quit
    
    log.Println("Shutting down server...")
    
    ctx, cancel = context.WithTimeout(context.Background(), 5*time.Second)
    defer cancel()
    
    if err := srv.Shutdown(ctx); err != nil {
        log.Fatal("Server forced to shutdown:", err)
    }
    
    log.Println("Server exited")
}
```

---

### 3. TYPE DEFINITIONS

#### 3.1 TypeScript Interfaces

**File: `src/types/priorityAction.ts`**

```typescript
export type Priority = "critical" | "high" | "medium";
export type Impact = "Critical" | "High" | "Medium" | "Low";
export type Effort = "Low" | "Medium" | "High";
export type Trend = "increasing" | "decreasing" | "stable";
export type Status = "not-started" | "in-progress" | "completed";

export interface PriorityAction {
  id: string;  // MongoDB ObjectID as string
  priority: Priority;
  title: string;
  description: string;
  impact: Impact;
  effort: Effort;
  recommendation: string;
  mentions: number;
  sentiment: number;
  trend: Trend;
  icon: string;
  status?: Status;
  created_at?: string;
  updated_at?: string;
}

export interface PriorityActionFormData {
  priority: Priority;
  title: string;
  description: string;
  impact: Impact;
  effort: Effort;
  recommendation: string;
  mentions: number;
  sentiment: number;
  trend: Trend;
  icon: string;
  status?: Status;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  total?: number;
}
```

---

### 4. FILE STRUCTURE

```
src/
├── pages/
│   ├── Dashboard.tsx                    (Halaman dashboard utama)
│   └── PriorityActionsManager.tsx       (Halaman CRUD Table)
├── components/
│   ├── ActionRecommendations.tsx        (Update: fetch dari API)
│   ├── PriorityActionsTable.tsx         (Komponen Table)
│   ├── PriorityActionForm.tsx           (Form Modal untuk Create/Edit)
│   └── ui/                              (Existing UI components)
├── hooks/
│   ├── usePriorityActions.ts            (Custom hook untuk API calls)
│   └── usePriorityActionsForm.ts        (Form management hook)
├── services/
│   └── api.ts                           (API service layer)
├── types/
│   └── priorityAction.ts                 (TypeScript interfaces)
├── contexts/
│   └── PriorityActionsContext.tsx        (Optional: Context untuk state management)
└── App.tsx                              (Update: routing setup)
```

---

### 5. IMPLEMENTATION STEPS

#### Step 1: Setup Backend (Golang + MongoDB)
1. Buat Go project dengan struktur folder yang sudah ditentukan
2. Initialize Go module: `go mod init your-project`
3. Install dependencies:
   ```bash
   go get github.com/gin-gonic/gin
   go get go.mongodb.org/mongo-driver/mongo
   go get github.com/go-playground/validator/v10
   go get github.com/joho/godotenv
   go get github.com/gin-contrib/cors
   ```
4. Setup MongoDB connection (pastikan MongoDB running di localhost:27017)
5. Create database `naradai` dan collection `priority_actions`
6. Create indexes pada collection:
   ```javascript
   db.priority_actions.createIndex({ "priority": 1 });
   db.priority_actions.createIndex({ "status": 1 });
   db.priority_actions.createIndex({ "created_at": -1 });
   ```
7. Implement semua layer (models, repository, service, handler)
8. Setup routes dan middleware (CORS, error handling)
9. Test API dengan Postman/Thunder Client atau curl
10. Run server: `go run cmd/server/main.go`

#### Step 2: Setup Frontend - Types & Services
1. Buat file `src/types/priorityAction.ts` (sudah ada di section 3.1)
2. Buat file `src/services/api.ts` dengan:
   - Base API URL configuration (default: `http://localhost:8080/api/v1`)
   - Axios/fetch instance dengan interceptors
   - Functions: `getAllActions()`, `getActionById()`, `createAction()`, `updateAction()`, `deleteAction()`

**Example API Service (`src/services/api.ts`):**
```typescript
import axios from 'axios';
import { PriorityAction, PriorityActionFormData, ApiResponse } from '../types/priorityAction';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor untuk handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

export const priorityActionsApi = {
  // Get all priority actions
  getAll: async (params?: { priority?: string; status?: string; limit?: number; offset?: number }) => {
    const response = await apiClient.get<ApiResponse<PriorityAction[]>>('/priority-actions', { params });
    return response.data;
  },

  // Get single priority action by ID
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<PriorityAction>>(`/priority-actions/${id}`);
    return response.data;
  },

  // Create new priority action
  create: async (data: PriorityActionFormData) => {
    const response = await apiClient.post<ApiResponse<PriorityAction>>('/priority-actions', data);
    return response.data;
  },

  // Update existing priority action
  update: async (id: string, data: PriorityActionFormData) => {
    const response = await apiClient.put<ApiResponse<PriorityAction>>(`/priority-actions/${id}`, data);
    return response.data;
  },

  // Delete priority action
  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/priority-actions/${id}`);
    return response.data;
  },
};
```

**Note:** Install axios jika belum ada:
```bash
npm install axios
```

#### Step 3: Setup Frontend - Routing
1. Update `src/main.tsx` dengan `BrowserRouter`
2. Update `src/App.tsx` dengan routes
3. Update `src/components/Header.tsx` dengan navigation link

#### Step 4: Create Custom Hooks
1. Buat `src/hooks/usePriorityActions.ts`:
   - `useState` untuk data
   - `useEffect` untuk fetch data
   - Functions untuk CRUD operations
   - Loading dan error states

#### Step 5: Create CRUD Table Component
1. Buat `src/components/PriorityActionsTable.tsx`
2. Implement table dengan semua kolom
3. Add action buttons (Edit, Delete, Duplicate)
4. Style sesuai dengan dashboard

#### Step 6: Create Form Component
1. Buat `src/components/PriorityActionForm.tsx`
2. Implement form dengan react-hook-form
3. Add validation
4. Handle submit (create/update)
5. Style sesuai dengan dashboard

#### Step 7: Create Manager Page
1. Buat `src/pages/PriorityActionsManager.tsx`
2. Integrate table dan form
3. Handle modal open/close
4. Add search/filter (optional)

#### Step 8: Update Dashboard Component
1. Update `src/components/ActionRecommendations.tsx`
2. Replace hardcoded data dengan API call menggunakan `priorityActionsApi.getAll()`
3. Handle loading dan error states
4. Convert icon string ke Lucide React component (gunakan mapping atau dynamic import)
5. Update state management untuk sync dengan CRUD table

**Example: Update ActionRecommendations.tsx**
```typescript
import { useState, useEffect } from 'react';
import { priorityActionsApi } from '../services/api';
import { PriorityAction } from '../types/priorityAction';
// ... other imports

export function ActionRecommendations() {
  const [actions, setActions] = useState<PriorityAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // ... other states

  useEffect(() => {
    const fetchActions = async () => {
      try {
        setLoading(true);
        const response = await priorityActionsApi.getAll();
        if (response.success && response.data) {
          setActions(response.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch actions');
      } finally {
        setLoading(false);
      }
    };

    fetchActions();
  }, []);

  // Icon mapping function
  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Package,
      MessageSquare,
      Zap,
      AlertTriangle,
      Target,
      // ... add more icons as needed
    };
    return iconMap[iconName] || Package; // default to Package
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // ... rest of component
}
```

#### Step 9: Testing
1. Test semua CRUD operations
2. Test form validation
3. Test error handling
4. Test loading states
5. Test integration dengan dashboard

---

### 6. DESIGN SPECIFICATIONS

#### 6.1 Color Scheme (sesuai dashboard)
- Primary Gradient: `from-violet-500 to-cyan-500`
- Background: `bg-gradient-to-br from-slate-50 via-white to-slate-50`
- Card Background: `bg-white`
- Border: `border-slate-200`
- Text Primary: `text-slate-900`
- Text Secondary: `text-slate-600`
- Priority Colors:
  - Critical: `from-red-500 to-orange-500`
  - High: `from-orange-500 to-amber-500`
  - Medium: `from-amber-500 to-yellow-500`
- Sentiment Colors:
  - Negative: `text-red-600`
  - Positive: `text-emerald-600`

#### 6.2 Spacing & Sizing
- Container: `max-w-[1600px] mx-auto px-6`
- Card Padding: `p-6`
- Gap: `gap-6` untuk grid, `gap-3` untuk flex items
- Border Radius: `rounded-2xl` untuk cards, `rounded-lg` untuk buttons
- Shadow: `shadow-sm` untuk cards, `shadow-lg` untuk hover

#### 6.3 Typography
- Heading 1: `text-2xl text-slate-900`
- Heading 2: `text-xl text-slate-900`
- Body: `text-sm text-slate-600`
- Label: `text-xs text-slate-500`

---

### 7. VALIDATION RULES

#### Frontend Validation
- **Title**: Required, min 3 characters, max 255 characters
- **Description**: Required, min 10 characters
- **Priority**: Required, must be one of: critical, high, medium
- **Impact**: Required, must be one of: Critical, High, Medium, Low
- **Effort**: Required, must be one of: Low, Medium, High
- **Recommendation**: Required, min 10 characters
- **Mentions**: Required, number >= 0
- **Sentiment**: Required, number between -1.0 and 1.0
- **Trend**: Required, must be one of: increasing, decreasing, stable
- **Icon**: Required, must be valid lucide-react icon name

#### Backend Validation
- Same rules as frontend
- Additional: Check data types, SQL injection prevention
- Return proper error messages

---

### 8. ERROR HANDLING

#### Frontend
- Show toast notifications (sonner) untuk:
  - Success: "Priority action created successfully"
  - Error: "Failed to create priority action: [error message]"
- Handle network errors
- Handle validation errors
- Show loading states

#### Backend
- Return proper HTTP status codes:
  - 200: Success
  - 201: Created
  - 400: Bad Request (validation error)
  - 404: Not Found
  - 500: Internal Server Error
- Return error messages dalam format JSON

---

### 9. TESTING CHECKLIST

- [ ] Create new priority action
- [ ] Edit existing priority action
- [ ] Delete priority action (dengan konfirmasi)
- [ ] Duplicate priority action
- [ ] Form validation (semua fields)
- [ ] Loading states (fetch, create, update, delete)
- [ ] Error handling (network error, validation error)
- [ ] Success feedback (toast notifications)
- [ ] Data sync antara CRUD table dan dashboard
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Navigation antara dashboard dan CRUD table

---

### 10. DEPENDENCIES YANG DIPERLUKAN

#### Frontend (sudah ada sebagian)
- `react-router-dom` ✅ (sudah ada)
- `react-hook-form` ✅ (sudah ada)
- `sonner` ✅ (sudah ada untuk toast)
- `lucide-react` ✅ (sudah ada untuk icons)
- `axios` atau `fetch` (untuk API calls)

#### Backend (Golang)
- `github.com/gin-gonic/gin` - Web framework
- `go.mongodb.org/mongo-driver` - MongoDB official driver
- `github.com/go-playground/validator/v10` - Validation library
- `github.com/joho/godotenv` - Environment variables
- `github.com/gin-contrib/cors` - CORS middleware
- Go 1.21+ required

---

## 📝 NOTES

1. **Icon Handling**: Simpan icon sebagai string (nama icon dari lucide-react), lalu render dengan dynamic import atau mapping
2. **Status Field**: Status adalah optional field, default "not-started"
3. **Timestamps**: Backend harus handle `created_at` dan `updated_at` otomatis (MongoDB ISODate)
4. **MongoDB ObjectID**: Frontend akan menerima ID sebagai string (hex format), bukan number
5. **Data Consistency**: Pastikan data di CRUD table dan dashboard selalu sync
6. **Performance**: Consider pagination jika data banyak (sudah diimplementasikan dengan limit & offset)
7. **Security**: Implement authentication/authorization jika diperlukan
8. **MongoDB Connection**: Pastikan MongoDB running sebelum start backend server
9. **Environment Variables**: Gunakan `.env` file untuk configuration (MongoDB URI, Port, CORS, dll)
10. **Error Handling**: Semua error harus return dalam format JSON yang konsisten

---

## 🚀 READY TO IMPLEMENT

Semua requirements sudah jelas. Mulai implementasi dari backend terlebih dahulu, kemudian frontend. Pastikan semua functionality bekerja dengan baik dan design sesuai dengan dashboard yang sudah ada.

