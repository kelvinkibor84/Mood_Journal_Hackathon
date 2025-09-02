from flask import Flask, request, jsonify, render_template
import mysql.connector

app = Flask(__name__)

# --- Database connection ---
def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="7500",
        database="mood_journal"
    )

# --- Home Page ---
@app.route("/")
def index():
    return render_template("index.html")  # entries will be loaded via JS

# --- Add entry (JSON) ---
@app.route("/add", methods=["POST"])
def add_entry():
    data = request.get_json()
    text = data.get("text", "")

    # --- Simple sentiment detection ---
    if "happy" in text.lower():
        emotion = "Positive"
        score = 1
    elif "sad" in text.lower():
        emotion = "Negative"
        score = -1
    else:
        emotion = "Neutral"
        score = 0

    # --- Save to DB ---
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO entries (text, emotion, score) VALUES (%s, %s, %s)",
        (text, emotion, score)
    )
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Entry added successfully",
        "text": text,
        "emotion": emotion,
        "score": score
    })

# --- Get entries as JSON ---
@app.route("/entries")
def get_entries():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM entries ORDER BY created_at DESC")
    entries = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(entries)

if __name__ == "__main__":
    app.run(debug=True)
