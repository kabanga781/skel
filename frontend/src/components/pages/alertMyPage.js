import React, { useState, useEffect } from 'react';
import Card from 'react-bootstrap/Card';
import axios from 'axios';

function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const result = await axios(
        'https://api-v3.mbta.com/routes'
      );
      setAlerts(result.data.data);
    }
    fetchData();
  }, []);

  return (
    <div>
      {alerts.map(alert => (
        <Card
          key={alert.id}
          body
          className="mx-1 my-2"
          style={{ width: "30rem" }}
        >
          <Card.Body>
            <Card.Title>{alert.attributes.long_name}</Card.Title>
            <Card.Text>
              Route ID: {alert.id}<br />
              Type: {alert.attributes.type}
            </Card.Text>
          </Card.Body>
        </Card>
      ))}

      <h1>Routes!</h1>
      {alerts.map(alert => (
        <div key={alert.id}>
          <h3>{alert.attributes.long_name}</h3>
          <p>Route ID: {alert.id}</p>
        </div>
      ))}
    </div>
  );
}

export default Alerts;
