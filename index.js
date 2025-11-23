import express from 'express'
import { paymentMiddleware } from '@space-meridian/x402-express'
import cors from 'cors'

const facilitatorUrl = 'https://x402.org/facilitator'
const payTo = '0xAf992Fbc0c22BC941A232c63dc1b0c0cD572D145'

const app = express();

app.use(cors());

app.use(
  paymentMiddleware(
    payTo,
    {
      "GET /weather": {
        // USDC amount in dollars
        price: "$0.001",
        // network: "base" // uncomment for Base mainnet
        // network: "solana" // uncomment for Solana mainnet
        network: "base-sepolia",
        config: {
          kyc: true,
        },
      },
    },
    {
      url: facilitatorUrl,
    },
  ),
);

app.get("/weather", (req, res) => {
  res.send({
    report: {
      weather: "sunny",
      temperature: 70,
    },
  });
});

app.listen(4021, () => {
  console.log(`Server listening at http://localhost:${4021}`);
});
