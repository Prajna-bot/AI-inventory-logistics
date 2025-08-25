import os, sys
import matplotlib
matplotlib.use('Agg')  # Set the backend to Agg before importing pyplot

import matplotlib.pyplot as plt

def supply_models():
    os.environ["SUMO_HOME"] = "C:\\Users\\nihma\\Downloads\\sumo-1.21.0"
    if 'SUMO_HOME' in os.environ:   # Check if SUMO sucessfully configured
        tools = os.path.join(os.environ["SUMO_HOME"], "tools")
        sys.path.append(tools)
    else:
        sys.exit("please declare environment variable 'SUMO_HOME'")

    from models import environment, agent, dijkstra
    supply_data={}

    network_file = 'C:/Users/Prajna/Downloads/Project-master/Project-master/backend/network_files/mangalore.net.xml'

    congestion = [("gne2124969573_1000000001", 10), ("gne677583745_2302498575", 10), ("gne5236931684_143675326", 20), ("gne1000000001_5735834058", 20), ("gne10734244602_1640449323", 10)]
    traffic_light = [(["2124969573", "2124969571"], 5), (["677583896", "1670458823"], 5), (["2210133573", "2210133562", "2210133501", "2210133223"], 5), (["4123498067", "4123498068", "2210132568", "2210132847"], 5), (["1197884608", "1197880914", "1197884584", "269953766"], 5), (["5762726921", "8948947765", "10845806303", "10845816012"], 5), (["677583804", "677583801", "677583803", "677583802"], 5), (["7211376203", "7211376202", "7211376200", "7211376201"], 5), (["2747527085", "1636307448", "678457498", "5780613945", "5780613944"], 5), (["5727497437", "5727497436", "678457587", "678457535"], 5), (["463099148", "1197913517"], 5), ("712814465", 5), ("1197913486", 5), ("9209244285", 5)]
    start_node = "101"
    end_node = "105"

    env = environment.traffic_env(network_file = network_file, traffic_light = traffic_light, evaluation = "t", congestion_level = "low")
    num_episodes = 2000
    num_converge = 3
    
    Dijkstra = dijkstra.Dijkstra(env, start_node, end_node)
    node_path_dij, edge_path_dij, dij_distance, dij_time, *_ = Dijkstra.search()

    Q_agent = agent.Q_Learning(env, start_node, end_node)
    qnode_path, qedge_path, qepisode, qlogs, q_distance, q_time = Q_agent.train(num_episodes, num_converge)

    S_agent = agent.SARSA(env, start_node, end_node, exploration_rate=0.1)
    s_node_path, s_edge_path, s_episode, s_logs, s_distance, s_time = S_agent.train(num_episodes, num_converge)

    min_time=min(dij_time,q_time,s_time)
    distance=0
    fig, ax = plt.subplots(figsize=(16, 8))
    if min_time==dij_time:
        env.visualize_plot(edge_path_dij) 
        fig.savefig('C:\\Users\\Prajna\\Downloads\\Project-master\\Project-master\\static\\dij_map.png')
        plt.close(fig)
        supply_data['map']=f'http://127.0.0.1:5000/static/dij_map.png'
        distance=dij_distance
    elif min_time==q_time:
        env.visualize_plot(qedge_path)
        fig.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\q_map.png')
        plt.close(fig) 
        supply_data['map']=f'http://127.0.0.1:5000/static/q_map.png'
        distance=q_distance
        # env.plot_performance(qepisode, qlogs)
        # fig.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\q_graph.png')
        # plt.close(fig)
        # image_urls['q_graph']=f'http://127.0.0.1:5000/static/q_graph.png'
    elif min_time==s_time:
        env.visualize_plot(s_edge_path)
        fig.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\sarsa_map.png')
        plt.close(fig)  
        supply_data['map']=f'http://127.0.0.1:5000/static/sarsa_map.png'
        distance=s_distance
        # env.plot_performance(s_episode, s_logs)
        # fig.savefig('C:\\Users\\nihma\\Desktop\\major\\static\\sarsa_graph.png')
        # plt.close(fig) 
        # image_urls['sarsa_graph']=f'http://127.0.0.1:5000/static/sarsa_graph.png'
    supply_data['min_time']=min_time
    supply_data['distance']=distance

    return supply_data