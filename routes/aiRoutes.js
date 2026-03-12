const express = require("express");
const router = express.Router();
const OpenAI = require("openai");
const Content = require("../models/Content");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

router.post("/generate", async (req, res) => {

  const { keyword, type } = req.body;

  let prompt = "";

  if (type === "blog") {
    prompt = `Write a SEO optimized blog about ${keyword}. Include title, headings, and conclusion.`;
  }

  if (type === "keywords") {
    prompt = `Generate SEO keywords for ${keyword}`;
  }

  if (type === "meta") {
    prompt = `Generate SEO meta title and meta description for ${keyword}`;
  }

  if (type === "rewrite") {
    prompt = `Rewrite this content professionally: ${keyword}`;
  }

  try {

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }]
    });

    const result = response.choices[0].message.content;

    const saved = await Content.create({
      keyword,
      type,
      result
    });

    res.json(saved);

  } catch (error) {

    console.log(error);
    res.status(500).json({ error: "AI generation failed" });

  }

});

module.exports = router;