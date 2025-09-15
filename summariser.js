const { ChatGroq } = require("@langchain/groq");

async function summariseText(text) {
  const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "llama-3.1-8b-instant",
  });
  const prompt = `Summarise this text:\n${text}`;
  const res = await model.invoke([{ role: "user", content: prompt }]);
  return res.content;
}

module.exports = { summariseText };
