import express from 'express';
import cors from 'cors';
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/route', (req, res) => {
    const { origin, destination, time, preferences } = req.body;
    console.log('Received request:', { origin, destination, time, preferences });

    // Dummy logic: strictly returning the requested JSON structure
    const response = {
        bestRoute: {
            totalTime: '55 min',
            totalCost: 35,
            crowdLevel: 'medium',
            legs: [
                {
                    mode: 'Train',
                    from: 'Andheri',
                    to: 'Goregaon',
                    time: 15,
                    cost: 10,
                    crowd: 'high'
                },
                {
                    mode: 'Auto',
                    from: 'Goregaon Station',
                    to: 'JP Morgan',
                    time: 8,
                    cost: 25,
                    crowd: 'low'
                },
                {
                    mode: 'Walk',
                    from: 'Auto Drop',
                    to: 'Office',
                    time: 3,
                    cost: 0,
                    crowd: 'low'
                }
            ]
        },
        alternatives: {
            cheapest: {
                totalTime: '68 min',
                totalCost: 18,
                crowdLevel: 'high',
                legs: [
                    { mode: 'Bus', from: 'Andheri', to: 'JP Morgan', time: 60, cost: 18, crowd: 'high' },
                    { mode: 'Walk', from: 'Stop', to: 'Office', time: 8, cost: 0, crowd: 'medium' }
                ]
            },
            leastCrowded: {
                totalTime: '70 min',
                totalCost: 45,
                crowdLevel: 'low',
                legs: [
                    { mode: 'Cab', from: 'Andheri', to: 'JP Morgan', time: 70, cost: 45, crowd: 'low' }
                ]
            },
            fastest: {
                // Same as best route for this mock
                totalTime: '55 min',
                totalCost: 35,
                crowdLevel: 'medium',
                legs: [
                    { mode: 'Train', from: 'Andheri', to: 'Goregaon', time: 15, cost: 10, crowd: 'high' },
                    { mode: 'Auto', from: 'Goregaon Station', to: 'JP Morgan', time: 8, "cost": 25, "crowd": "low" },
                    { mode: 'Walk', from: 'Auto Drop', to: 'Office', time: 3, "cost": 0, "crowd": "low" }
                ]
            }
        },
        cabOption: {
            estimatedFare: 180,
            olaLink: "https://book.olacabs.com/?pickup=lat,lng&drop=lat,lng",
            uberLink: "https://m.uber.com/ul/?action=setPickup&pickup=my_location&drop=lat,lng"
        }
    };

    res.json(response);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
