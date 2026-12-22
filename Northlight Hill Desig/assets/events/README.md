# Events data (Events page calendar)

The calendar on `templates/events/Events.dc.html` reads `events.json` in this folder.
It is an empty list for now. To add an event, put one object per event inside the brackets:

```json
[
  {
    "date": "2027-01-08",
    "start": "19:00",
    "end": "21:00",
    "title": "Music & Worship Night",
    "location": "Main hall",
    "description": "A band, the lights down, and a couple of hours of singing. Everyone welcome."
  },
  {
    "date": "2027-01-16",
    "title": "Community Potluck"
  }
]
```

- `date` (required): YYYY-MM-DD.
- `title` (required).
- `start` / `end` (optional): 24-hour HH:MM. Leave `start` out for an all-day event.
- `location`, `description` (optional): shown when someone clicks the event.

Rules: double quotes only, a comma between events, no comma after the last one.
Check the file at https://jsonlint.com if the calendar shows nothing after an edit.
