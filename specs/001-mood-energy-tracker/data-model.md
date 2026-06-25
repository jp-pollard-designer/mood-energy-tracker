# Data Model: Mood & Energy Tracker

This document defines the storage schemas and data validation rules for the local database.

## LogEntry Entity

The core data unit representing a single user log entry.

### Schema (JSON Representation)
```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier (UUID v4 or millisecond timestamp)."
    },
    "timestamp": {
      "type": "string",
      "format": "date-time",
      "description": "ISO-8601 timestamp in UTC or local offset."
    },
    "mood": {
      "type": "integer",
      "minimum": 1,
      "maximum": 10,
      "description": "Mood rating from 1 (lowest) to 10 (highest)."
    },
    "energy": {
      "type": "integer",
      "minimum": 1,
      "maximum": 10,
      "description": "Energy rating from 1 (lowest) to 10 (highest)."
    },
    "note": {
      "type": "string",
      "maxLength": 500,
      "description": "Optional text diary note."
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Array of tags associated with the entry."
    }
  },
  "required": ["id", "timestamp", "mood", "energy", "tags"]
}
```

### State Transitions & Storage Key
- **Storage Key**: `mood_energy_logs`
- **Format**: A serialized JSON array of `LogEntry` objects: `[ { ... }, { ... } ]`.
- **Sorting**: The array is read and sorted in-memory by `timestamp` descending before rendering the history.
