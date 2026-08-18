from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__)

PRODUCTS = {
    "classic": {"name": "Classic Whole Cashews", "weight": "Natural • 250g", "price": 349},
    "salted": {"name": "Sea Salt Roasted", "weight": "Lightly salted • 250g", "price": 399},
    "masala": {"name": "Spiced Masala Cashews", "weight": "Bold & aromatic • 200g", "price": 379},
}


@app.get("/")
def home():
    return send_from_directory(app.root_path, "index.html")


@app.get("/styles.css")
def styles():
    return send_from_directory(app.root_path, "styles.css")


@app.get("/script.js")
def script():
    return send_from_directory(app.root_path, "script.js")


@app.get("/api/products")
def products():
    return jsonify(PRODUCTS)


@app.post("/api/newsletter")
def newsletter():
    email = (request.json or {}).get("email", "").strip()
    if not email or "@" not in email:
        return jsonify(message="Please enter a valid email address."), 400
    # Replace this with a database or email service when the store goes live.
    return jsonify(message="Thank you—welcome to the Srimanvi family!")


if __name__ == "__main__":
    app.run(debug=True)
