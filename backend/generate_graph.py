import matplotlib
matplotlib.use('Agg')  # Set the backend to Agg before importing pyplot

import matplotlib.pyplot as plt

def generate_graph():
    # Create a sample graph
    plt.plot([1, 2, 3, 7], [10, 20, 25, 30])
    plt.title("Sample Graph")
    plt.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\sample_graph.png')
    plt.close()
    # Return the image URL
    graph_url =  f'http://127.0.0.1:5000/static/sample_graph.png'
    return graph_url

def revenue_graph(data):
    product_names = [row['product_name'] for row in data]
    revenues = [row['revenue_contribution'] for row in data]
    plt.figure(figsize=(6,6))
    plt.pie(revenues, labels=product_names, autopct='%1.1f%%', startangle=140)
    plt.title('Revenue Contribution by Product')
    plt.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\revenue_graph.png')
    plt.close()
    graph_url =  f'http://127.0.0.1:5000/static/revenue_graph.png'
    return graph_url

def sales_graph(data):
    dates = [row['sale_date'] for row in data]
    revenues = [row['total_sales'] for row in data]
    plt.figure(figsize=(6, 6))
    plt.plot(dates, revenues, marker='o', color='b', label='Total Revenue')
    plt.title('Sales vs Date (Revenue)', fontsize=14)
    plt.xlabel('Sale Date', fontsize=12)
    plt.ylabel('Total Revenue ($)', fontsize=12)
    plt.xticks(rotation=30)
    plt.grid(True)
    plt.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\sales_graph.png')
    plt.close()
    graph_url= f'http://127.0.0.1:5000/static/sales_graph.png'
    return graph_url

def turnover_graph(data):
    products = [row['product_name'] for row in data]
    turnover_ratios = [row['stock_turnover_ratio'] for row in data]
    plt.figure(figsize=(6, 6))
    plt.bar(products, turnover_ratios, color='skyblue')
    plt.title('Stock Turnover by Product', fontsize=14)
    plt.xlabel('Product Name', fontsize=12)
    plt.ylabel('Stock Turnover Ratio', fontsize=12)
    plt.xticks(rotation=45)  
    plt.tight_layout()
    plt.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\turnover_graph.png')
    plt.close()
    graph_url= f'http://127.0.0.1:5000/static/turnover_graph.png'
    print("generate_graph.py ran successfully")
    return graph_url


