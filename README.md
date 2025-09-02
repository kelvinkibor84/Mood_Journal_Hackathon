# Mood Journal – AI-Powered Emotion Tracker (Flask + MySQL + Chart.js)

This is a minimal, working starter you can run locally and demo fast.

## 1) Prerequisites
- Python 3.9+
- MySQL Server (with a user that can create tables)
- A free Hugging Face API token: https://huggingface.co/settings/tokens

## 2) Setup (copy–paste friendly)
```bash
# 1) Create and activate a virtualenv
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

# 2) Install deps
pip install -r requirements.txt

# 3) Create database schema
# Open MySQL and run the SQL in db.sql
# Or from CLI:  mysql -u root -p < db.sql

# 4) Configure environment
cp .env.example .env         # On Windows: copy .env.example .env
# Edit .env and set HF_API_TOKEN and DB_* credentials

# 5) Run
python app.py
# Open http://127.0.0.1:5000
```

## Notes
- On first run, entries table will be ensured to exist (but please run db.sql to create DB).
- If the Hugging Face model is sleeping, the first call may take a few seconds.
- Sentiment score saved is **positivity** within [0,1].
