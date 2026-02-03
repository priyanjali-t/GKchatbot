const { getBotReply } = require("../services/bot.service");

const chatHandler = async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ reply: "Message is required" });
  }

  const reply = await getBotReply(userMessage);
  res.json({ reply });
};

module.exports = { chatHandler };
