from flask import Flask, jsonify, request
from generate_graph import revenue_graph,sales_graph,turnover_graph
from demand_forecasting import demand_forecast
from supply import supply_models
from flask_cors import CORS
import mysql.connector
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity

app = Flask(__name__,static_folder="C:/Users/nihma/Desktop/major/static")
CORS(app,origins=["http://localhost:3000"],allow_headers=["Authorization", "Content-Type"],supports_credentials=True) 

app.config["JWT_SECRET_KEY"] = "your_jwt_secret_key"
jwt = JWTManager(app)

db = mysql.connector.connect(
    host="127.0.0.1",
    user="root",
    password="prajna19", #add password
    database="project" #db name
)

@app.route('/register', methods=['POST'])
def register_user():
    data = request.get_json()
    Name = data['Name']
    BusName= data['BusName']
    Email = data['Email']
    Phno = data['Phno']
    Btype = data['Btype']
    Password = data['Password']

    cursor = db.cursor()

    try:
        # Insert user data into the database
        cursor.execute("INSERT INTO users (Name,BusName, Email, Phno, Btype, Password) VALUES (%s, %s, %s, %s, %s, %s)", (Name,BusName, Email, Phno, Btype, Password))
        db.commit()
        return jsonify({"msg": "User registered successfully"}), 201
    except mysql.connector.Error as Error:
        return jsonify({"msg": str(Error)}), 500
    finally:
        cursor.close()

@app.route('/login', methods=['POST'])
def login_user():
    data = request.get_json()
    Email = data['Email']
    Password = data['Password']

    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE Email = %s AND Password = %s", (Email, Password))
    user = cursor.fetchone()
    cursor.close()

    if user:
        access_token = create_access_token(identity={"Email": user["Email"], "Name": user["Name"],"BusName":user["BusName"]})
        return jsonify({'msg': 'Login successful', 'status': 'success','access_token':access_token})
    else:
        return jsonify({'msg': 'Invalid username or password', 'status': 'error'}), 401

# inventory items for the logged-in user
@app.route('/inventory', methods=['GET'])
@jwt_required()
def get_inventory():
    user = get_jwt_identity()  # Get the logged-in user's email
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM inventory WHERE user_email = %s", (user['Email'],))
    items = cursor.fetchall()
    cursor.close()
    return jsonify(items)

# Add item
@app.route('/inventory', methods=['POST'])
@jwt_required()
def add_item():
    user = get_jwt_identity()
    data = request.json
    cursor = db.cursor()
    cursor.execute("INSERT INTO inventory (name, quantity, price, user_email) VALUES (%s, %s, %s, %s)", (data['name'], data['quantity'], data['price'], user['Email']))
    db.commit()
    new_item_id = cursor.lastrowid
    cursor.execute("SELECT * FROM inventory WHERE id = %s", (new_item_id,))
    new_item = cursor.fetchone()
    cursor.close()
    return jsonify(new_item), 201

# Update item quantity
@app.route('/inventory/<int:item_id>', methods=['PUT'])
@jwt_required()
def update_item(item_id):
    user= get_jwt_identity()
    data = request.json
    quantity_change = data['quantity']
    cursor = db.cursor()
    # Check if item belongs to the user
    cursor.execute("SELECT * FROM inventory WHERE id = %s AND user_email = %s", (item_id, user['Email']))
    item = cursor.fetchone()
    if item:
        # Update item quantity
        cursor.execute("UPDATE inventory SET quantity = quantity + %s WHERE id = %s", (quantity_change, item_id))
        db.commit()
        # Fetch updated item
        cursor.execute("SELECT * FROM inventory WHERE id = %s", (item_id,))
        updated_item = cursor.fetchone()
    else:
        updated_item = None
    cursor.close()
    if updated_item:
        return jsonify(updated_item)
    else:
        jsonify({'error': 'Item not found or unauthorized'}), 404

# Delete an item
@app.route('/inventory/<int:item_id>', methods=['DELETE'])
@jwt_required()
def delete_item(item_id):
    user = get_jwt_identity()
    cursor = db.cursor()
    # Delete only if item belongs to user
    cursor.execute("DELETE FROM inventory WHERE id = %s AND user_email = %s", (item_id, user['Email']))
    db.commit()
    cursor.close()
    if cursor.rowcount > 0:
        return jsonify({'message': 'Item deleted'})
    else:
        jsonify({'error': 'Item not found or unauthorized'}), 404

@app.route('/graph', methods=['GET'])
@jwt_required()
def graph():
    user = get_jwt_identity()
    cursor = db.cursor(dictionary=True)
    query1 = """
            SELECT i.name AS product_name, SUM(s.total_revenue) AS revenue_contribution
            FROM Sales s
            JOIN inventory i ON s.product_id = i.id
            WHERE s.user_email = %s
            GROUP BY i.name;
            """
    cursor.execute(query1,(user['Email'],))
    data1=cursor.fetchall()
    query2= """
        SELECT sale_date, SUM(total_revenue) AS total_sales
        FROM Sales WHERE user_email = %s
        GROUP BY sale_date
        ORDER BY sale_date;
        """
    cursor.execute(query2,(user['Email'],))
    data2=cursor.fetchall()
    query3="""
    SELECT i.name AS product_name,SUM(s.quantity_sold) / AVG(i.quantity) AS stock_turnover_ratio
    FROM Sales s JOIN inventory i ON s.product_id = i.id
    WHERE s.user_email=%s
    GROUP BY i.name
    ORDER BY stock_turnover_ratio DESC;
    """
    cursor.execute(query3,(user['Email'],))
    data3=cursor.fetchall()
    cursor.close()
    graph_url1=revenue_graph(data1)
    graph_url2=sales_graph(data2)
    graph_url3=turnover_graph(data3)
    return jsonify({'graph_url1': graph_url1,'graph_url2':graph_url2,'graph_url3':graph_url3})

@app.route('/demand', methods=['GET'])
@jwt_required()
def demand():
    user = get_jwt_identity()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT total_revenue, sale_date FROM Sales WHERE user_email = %s ORDER BY sale_date",(user['Email'],))
    data1=cursor.fetchall()
    query= """SELECT i.name AS product_name,
            SUM(s.quantity_sold) / AVG(i.quantity) AS stock_turnover_ratio,
            SUM(s.total_revenue) AS revenue_contribution,
            CAST((0.7 * (SUM(s.quantity_sold) / AVG(i.quantity)) + 0.3 * SUM(s.total_revenue)) AS UNSIGNED) AS shelf_space_allocation
            FROM Sales s JOIN inventory i ON s.product_id = i.id
            WHERE s.user_email = %s 
            GROUP BY i.name
            ORDER BY shelf_space_allocation DESC;
            """
    cursor.execute(query,(user['Email'],))
    data2=cursor.fetchall()
    cursor.close()
    graph_url=demand_forecast(data1)
    return jsonify({
        'graph_url': graph_url,
        'shelfData': data2           
        })

@app.route('/supply', methods=['GET'])
def supply():
    try:
        supply_data = supply_models()
        return jsonify({
            'status': 'success',
            'data': supply_data
        })
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500