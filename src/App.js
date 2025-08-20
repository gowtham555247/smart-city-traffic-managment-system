import React, { useEffect, useState } from "react";

function App() {
  const [trafficData, setTrafficData] = useState([]);

  const fetchTraffic = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/traffic");
      const data = await response.json();
      setTrafficData(data);
    } catch (error) {
      console.error("Error fetching traffic data:", error);
    }
  };

  useEffect(() => {
    fetchTraffic();
    const interval = setInterval(fetchTraffic, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Smart City Traffic Management</h1>
      {trafficData.length === 0 ? (
        <p>Loading traffic data...</p>
      ) : (
        trafficData.reduce((acc, status) => {
          if (!acc[status.intersection_id]) acc[status.intersection_id] = [];
          acc[status.intersection_id].push(status);
          return acc;
        }, {})
      ) &&
      Object.entries(
        trafficData.reduce((acc, status) => {
          if (!acc[status.intersection_id]) acc[status.intersection_id] = [];
          acc[status.intersection_id].push(status);
          return acc;
        }, {})
      ).map(([intersectionId, statuses]) => (
        <div key={intersectionId} style={{ marginBottom: 30 }}>
          <h2>Intersection {intersectionId}</h2>
          <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
              <tr>
                <th>Direction</th>
                <th>Vehicle Count</th>
                <th>Traffic Light</th>
              </tr>
            </thead>
            <tbody>
              {statuses.map(({ direction, vehicle_count, traffic_light }, idx) => (
                <tr key={idx}>
                  <td>{direction}</td>
                  <td>{vehicle_count}</td>
                  <td style={{ color: traffic_light === "GREEN" ? "green" : "red" }}>
                    {traffic_light}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default App;
