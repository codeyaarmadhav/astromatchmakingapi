const axios = require("axios");

exports.getAshtakootScore = async (req, res) => {
  try {
    const response = await axios.post(
      "https://json.freeastrologyapi.com/match-making/ashtakoot-score",
      req.body,
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.ASTRO_API_KEY
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Astro API Error:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch Ashtakoot score",
      error: error.response?.data || error.message
    });
  }
};
