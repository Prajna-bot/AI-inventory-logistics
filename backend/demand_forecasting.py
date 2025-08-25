import matplotlib
matplotlib.use('Agg')  # Use Agg backend for saving plots without a GUI

import matplotlib.pyplot as plt
import pandas as pd
import numpy as np


def demand_forecast(data):
    df = pd.DataFrame(data)

    if 'total_revenue' not in df.columns or 'sale_date' not in df.columns:
        raise ValueError("The table must contain 'total_revenue' and 'sale_date' columns.")

    df['sale_date'] = pd.to_datetime(df['sale_date'])
    df['month_year'] = df['sale_date'].dt.strftime('%Y-%m')

    monthly_data = df.groupby('month_year')['total_revenue'].mean().reset_index()

    # Calculate growth rate
    last_value = monthly_data['total_revenue'].iloc[-1]
    previous_value = monthly_data['total_revenue'].iloc[-2]
    growth_rate = (last_value - previous_value) / previous_value

    # Forecast next 3 months
    forecast_values = []
    current_value = last_value
    for _ in range(3):
        next_value = current_value * (1 + growth_rate)
        forecast_values.append(next_value)
        current_value = next_value

    forecast = np.array(forecast_values)

    # Plotting
    plt.figure(figsize=(10, 10))
    plt.plot(monthly_data['month_year'], monthly_data['total_revenue'],
             label='Actual Revenue', color='blue', marker='o')

    last_date = pd.to_datetime(monthly_data['month_year'].iloc[-1])
    forecast_dates = [(last_date + pd.DateOffset(months=i+1)).strftime('%Y-%m') for i in range(3)]

    plt.scatter(forecast_dates, forecast, label='Forecast', color='red', marker='s')
    plt.axvline(x=monthly_data['month_year'].iloc[-1], color='red', linestyle='--', label='Forecast Start')

    plt.xlabel("Month")
    plt.ylabel("Total Revenue")
    plt.title("Monthly Revenue Data and Forecast")
    plt.xticks(rotation=45)
    plt.legend()
    plt.grid(True)
    plt.tight_layout()

    # Save plot to file
    plt.savefig('C:\\Users\\Prajna\\Downloads\\Project-master\\Project-master\\staticdemand_graph.png')
    plt.close()

    print("generate_graph.py ran successfully")

    return 'http://127.0.0.1:5000/static/demand_graph.png'


# ✅ Place this OUTSIDE the function
if __name__ == "__main__":
    sample_data = {
        'sale_date': ['2024-01-15', '2024-02-15', '2024-03-15', '2024-04-15', '2024-05-15'],
        'total_revenue': [10000, 12000, 13000, 15000, 17000]
    }

    result = demand_forecast(sample_data)
    print("Graph URL:", result)
