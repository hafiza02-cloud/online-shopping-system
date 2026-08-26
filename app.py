from flask import Flask, render_template, session, redirect, url_for, jsonify, request

app = Flask(__name__)
app.secret_key = "shopease-secret-key"


products = [
    {
        "id": 1,
        "name": "Wireless Headphones",
        "category": "Electronics",
        "price": 1499,
        "icon": "🎧"
    },
    {
        "id": 2,
        "name": "Smart Watch",
        "category": "Electronics",
        "price": 1999,
        "icon": "⌚"
    },
    {
        "id": 3,
        "name": "Casual Backpack",
        "category": "Fashion",
        "price": 899,
        "icon": "🎒"
    },
    {
        "id": 4,
        "name": "Cotton T-Shirt",
        "category": "Fashion",
        "price": 599,
        "icon": "👕"
    },
    {
        "id": 5,
        "name": "Coffee Mug",
        "category": "Home",
        "price": 299,
        "icon": "☕"
    },
    {
        "id": 6,
        "name": "Desk Lamp",
        "category": "Home",
        "price": 749,
        "icon": "💡"
    }
]


@app.route("/")
def home():
    return render_template("index.html", products=products)


@app.route("/add-to-cart/<int:product_id>")
def add_to_cart(product_id):

    cart = session.get("cart", [])

    cart.append(product_id)

    session["cart"] = cart

    return redirect(url_for("home"))


@app.route("/remove-from-cart/<int:product_id>")
def remove_from_cart(product_id):

    cart = session.get("cart", [])

    if product_id in cart:
        cart.remove(product_id)

    session["cart"] = cart

    return jsonify({"success": True})


@app.route("/cart-data")
def cart_data():

    cart = session.get("cart", [])

    items = []

    total = 0

    for product_id in cart:

        product = next(
            (p for p in products if p["id"] == product_id),
            None
        )

        if product:

            items.append(product)

            total += product["price"]

    cart_items = []

    for product in products:

        quantity = cart.count(product["id"])

        if quantity > 0:

            item = product.copy()

            item["quantity"] = quantity

            cart_items.append(item)

    return jsonify({
        "items": cart_items,
        "count": len(cart),
        "total": total
    })


@app.route("/checkout", methods=["POST"])
def checkout():

    cart = session.get("cart", [])

    if not cart:

        return jsonify({
            "success": False,
            "message": "Your cart is empty."
        })

    data = request.get_json()

    name = data.get("name", "")
    address = data.get("address", "")

    if not name or not address:

        return jsonify({
            "success": False,
            "message": "Please enter your name and address."
        })

    total = 0

    for product_id in cart:

        product = next(
            (p for p in products if p["id"] == product_id),
            None
        )

        if product:
            total += product["price"]

    order_number = 1000 + len(cart)

    session["cart"] = []

    return jsonify({
        "success": True,
        "message":
            f"Thank you {name}! Your order #{order_number} "
            f"has been placed successfully. Total: ₹{total}"
    })


if __name__ == "__main__":
    app.run(debug=True)
    