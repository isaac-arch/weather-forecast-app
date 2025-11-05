from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Simulated weather data
weather_data = {
    "Lagos": {"temperature": 31, "humidity": 80, "condition": "Sunny", "wind": 12},
    "Abuja": {"temperature": 26, "humidity": 70, "condition": "Cloudy", "wind": 9},
    "London": {"temperature": 15, "humidity": 60, "condition": "Rainy", "wind": 14},
    "New York": {"temperature": 22, "humidity": 65, "condition": "Windy", "wind": 20},
    "Tokyo": {"temperature": 28, "humidity": 75, "condition": "Clear Night", "wind": 8}
}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/weather/<city>")
def get_weather(city):
    city = city.title()
    data = weather_data.get(city, {"error": "City not found"})
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)