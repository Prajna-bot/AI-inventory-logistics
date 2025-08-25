import heapq
import datetime


class Dijkstra:
    def __init__ (self, env, start_node, end_node):
        # Initialize environment
        self.env = env
        self.env.set_start_end(start_node, end_node)


    def reset(self):
        self.cost = {node: float('inf') for node in self.env.nodes}
        self.predecessor = {node: None for node in self.env.nodes}
        self.cost[self.env.start_node] = 0
        self.priority_queue = [(0, self.env.start_node)]


    def cost_funct(self, current_cost, neigh_edge):
        if self.env.evaluation in ("distance", "d"):
            cost = current_cost + self.env.get_edge_distance(neigh_edge)
        else:
            cost = current_cost + self.env.get_edge_time(neigh_edge)
        return cost


    def search(self):
        start_time = datetime.datetime.now()
        self.reset()
        while self.priority_queue:
            current_cost, current_node = heapq.heappop(self.priority_queue)

            #end node 
            if current_node == self.env.end_node:
                break

            for neigh_edge in self.env.decode_node_to_edges(current_node, direction = 'outgoing'):  # neighbors nodes
                neigh_node = self.env.decode_edge_to_node(neigh_edge, direction = 'end')
                tentative_cost = self.cost_funct(current_cost, neigh_edge)
                # if distance is less than the current distance of the neighbor:
                if tentative_cost < self.cost[neigh_node]:
                    self.cost[neigh_node] = tentative_cost
                    self.predecessor[neigh_node] = current_node
                    heapq.heappush(self.priority_queue, (tentative_cost, neigh_node))     
        # Construct the path
        node_path = []
        edge_path = []
        current_node = self.env.end_node
        while current_node is not None:
            node_path.append(current_node)
            current_node = self.predecessor[current_node]
        node_path.reverse()

        for index in range(len(node_path)-1):
            edge = set(self.env.decode_node_to_edges(node_path[index], "outgoing")) & set(self.env.decode_node_to_edges(node_path[index+1], "incoming"))
            edge_path.append(next(iter(edge)))

        # time the search process
        end_time = datetime.datetime.now()
        time_difference = end_time - start_time
        processing_seconds = time_difference.total_seconds()

        # Print out results
        print('Search Completed...')
        print(f'-- States: {node_path} \n-- Edges: {edge_path}')
        print(f'-- Processing Time: {processing_seconds} seconds')
        distance=round(self.env.get_edge_distance(edge_path), 2)
        time=0
        if self.env.evaluation in ("distance", "d"):
            print(f'-- Distance travelled: {distance} m')
        else:
            time=round(self.env.get_edge_time(edge_path), 2)
            print(f'-- Travelled Time taken: {time} mins')

        return node_path, edge_path, distance,time 