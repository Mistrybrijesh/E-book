// const { GoogleGenerativeAI } = require("@google/generative-ai");


// const genAI = new GoogleGenerativeAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });


//     //@desc Generate a book outline
//     //@route POST /api/ai/book-outline
//     //@access Public
//     const generateOutline = async (req, res) => {
//         try {
//             const{topic, style, numChapters, description} = req.body;
//         if(!topic)
//         {
//             return res.status(400).json({Message: "please provide a topic"});
//         }
//         const prompt = ` You are an expert book outline generator. Create a comprehensive book outline based on the following requirements:

//             Topic: "${topic}"
//             ${description ? `Description: ${description}` : ""}
//             Writing Style: ${style}
//             Number of Chapters: ${numChapters || 5}

//         Requirements:
//         1. Generate exactly ${numChapters || 5} chapters
//         2. Each chapter title should be clear, engaging, and follow a logical progression
//         3. Each chapter description should be 2-3 sentences explaining what the chapter covers
//         4. Ensure chapters build upon each other coherently
//         5. Match the "${style}" writing style in your titles and descriptions

//         Output Format:
//         Return ONLY a valid JSON array with no additional text, markdown, or formatting.
//         Each object must have exactly two keys: "title" and "description".
//         Example:
//         [
//             {
//                 "title": "Chapter 1: Introduction to the Topic",
//                 "description": "A comprehensive overview introducing the main concepts."
//             },
//             {
//                 "title": "Chapter 2: Core Principles",
//                  "description": "Explores fundamental principles with real-world examples."
//              }
//         ]
//         Generate the outline now`;


//         const response = await ai.models.generateContent({
//             model:"gemini-2-5-flash-lite",
//             contents: prompt,
//         });
//         const text= response.text;

//         //Find and extract the outline from the response text

//         const startIndex = text.indexOf("[");
//         const endIndex = text.lastIndexOf("]");


//         if(startIndex===-1 || endIndex===-1)
//         {
//             console.error("could not find JSON array in AI response",text);
//             return res.status(500).json({Message: "Failed to parse AI response, no JSON array found."});
//         }
       
//         const jsonstring = text.substring(startIndex, endIndex +1);
       
//         try {
//             const outline = JSON.parse(jsonstring);
//             return res.status(200).json({outline});
//         }
//         catch(e)
//         {
//             console.error("Failed to parse AI response:",jsonString);
//             res.status(500).json({
//                 message:
//                 "Failed to generate a valid outline. The AI response was not valid JSON",

//             })
//         }
//     }
//         catch (error) {
//             console.error("Error generating book outline:", error);
//             res.status(500).json({Message: "Server Error during AI outline generation" });    
//         }
//     };


//     //desc Generate content for a chapter
//     //@route POST /api/ai/chapter-content
//     //@access Private 

//     const generateChapterContent = async (req, res) => {
//         try {
//         }
//         catch (error) {
//             console.error("Error generating chapter content:", error);
//             res.status(500).json({Message: "Server Error during AI chapter generation" });    
//         }
//     };
//     module.exports = {
//         generateOutline,
//         generateChapterContent,
//     };


// const { GoogleGenerativeAI } = require("@google/generative-ai");

// // Initialize Gemini AI client
// const genAI = new GoogleGenerativeAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });


// // @desc Generate a book outline
// // @route POST /api/ai/generate-outline
// // @access Public
// const generateOutline = async (req, res) => {
//   try {
//     const { topic, style, numChapters, description } = req.body;

//     if (!topic) {
//       return res.status(400).json({ Message: "Please provide a topic" });
//     }

//     const prompt = `
// You are an expert book outline generator. Create a comprehensive book outline based on the following details:

// Topic: "${topic}"
// ${description ? `Description: ${description}` : ""}
// Writing Style: ${style || "Informative"}
// Number of Chapters: ${numChapters || 5}

// Requirements:
// 1. Generate exactly ${numChapters || 5} chapters
// 2. Each chapter title should be clear and engaging
// 3. Each chapter description should be 2-3 sentences long
// 4. Ensure chapters follow a logical flow
// 5. Use the "${style || "informative"}" tone throughout

// Return ONLY a valid JSON array with objects having "title" and "description" keys.
// Example:
// [
//   {
//     "title": "Chapter 1: Introduction",
//     "description": "An overview of the main concepts and purpose of this book."
//   },
//   {
//     "title": "Chapter 2: Background",
//     "description": "Detailed exploration of the fundamental ideas behind the topic."
//   }
// ]`;

//     // Call Gemini API
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//     const result = await model.generateContent(prompt);

//     // Get text response
//     const text = result.response.text();

//     // Try parsing JSON directly
//     const jsonStart = text.indexOf("[");
//     const jsonEnd = text.lastIndexOf("]") + 1;

//     if (jsonStart === -1 || jsonEnd === -1) {
//       console.error("AI response did not contain valid JSON:", text);
//       return res
//         .status(500)
//         .json({ Message: "Failed to parse AI response (no JSON found)" });
//     }

//     const jsonString = text.substring(jsonStart, jsonEnd);

//     try {
//       const outline = JSON.parse(jsonString);
//       return res.status(200).json({ outline });
//     } catch (e) {
//       console.error("JSON parse error:", e.message, "\nResponse text:", text);
//       return res
//         .status(500)
//         .json({ Message: "Invalid JSON returned by AI model" });
//     }
//   } catch (error) {
//     console.error("Error generating book outline:", error);
//     res
//       .status(500)
//       .json({ Message: "Server Error during AI outline generation" });
//   }
// };

//     const generateChapterContent = async (req, res) => {
//         try {
//         }
//         catch (error) {
//             console.error("Error generating chapter content:", error);
//             res.status(500).json({Message: "Server Error during AI chapter generation" });    
//         }
//     };

// module.exports = {
//   generateOutline,
//   generateChapterContent,
// };


const axios = require("axios");
require("dotenv").config();

// @desc Generate a book outline
// @route POST /api/ai/generate-outline
// @access Public
const generateOutline = async (req, res) => {
  try {
    const { topic, style, numChapters, description } = req.body;

    if (!topic) {
      return res.status(400).json({ Message: "Please provide a topic" });
    }

    // Create the AI prompt
    const prompt = `
You are an expert book outline generator. Create a comprehensive book outline based on the following details:

Topic: "${topic}"
${description ? `Description: ${description}` : ""}
Writing Style: ${style || "Informative"}
Number of Chapters: ${numChapters || 5}

Requirements:
1. Generate exactly ${numChapters || 5} chapters
2. Each chapter title should be clear and engaging
3. Each chapter description should be 2-3 sentences long
4. Ensure chapters follow a logical flow
5. Use the "${style || "informative"}" tone throughout

Return ONLY a valid JSON array with objects having "title" and "description" keys.
Example:
[
  {
    "title": "Chapter 1: Introduction",
    "description": "An overview of the main concepts and purpose of this book."
  },
  {
    "title": "Chapter 2: Background",
    "description": "Detailed exploration of the fundamental ideas behind the topic."
  }
]`;

    // Call OpenRouter API
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini", // or another free model available on OpenRouter
        messages: [
          { role: "system", content: "You are a professional book writer AI." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Extract the response text from AI
    const text = response.data?.choices?.[0]?.message?.content || "";

    // Parse JSON content from AI response
    const start = text.indexOf("[");
    const end = text.lastIndexOf("]") + 1;

    if (start === -1 || end === -1) {
      console.error("AI response did not contain valid JSON:", text);
      return res
        .status(500)
        .json({ Message: "Failed to parse AI response (no JSON found)" });
    }

    const jsonString = text.substring(start, end);

    try {
      const outline = JSON.parse(jsonString);
      return res.status(200).json({ outline });
    } catch (e) {
      console.error("JSON parse error:", e.message, "\nResponse text:", text);
      return res
        .status(500)
        .json({ Message: "Invalid JSON returned by AI model" });
    }
  } catch (error) {
    console.error("Error generating book outline:", error?.response?.data || error.message);
    res
      .status(500)
      .json({ Message: "Server Error during AI outline generation" });
  }
};

// You can later implement chapter content generation the same way
const generateChapterContent = async (req, res) => {
  try {
    const { chapterTitle, chapterDescription, style } = req.body;

    if (!chapterTitle) {
      return res.status(400).json({ Message: "Please provide a chapter title" });
    }

    const prompt = `
You are an expert writer specializing in ${style} content. 
Write a complete chapter for a book with the following specifications:

Chapter Title: "${chapterTitle}"
${chapterDescription ? `Chapter Description: ${chapterDescription}` : ""}

Writing Style: ${style}
Target Length: Comprehensive and detailed (aim for 1500–2500 words)

Requirements:
1. Write in a ${style.toLowerCase()} tone throughout the chapter.
2. Structure the content with clear sections and smooth transitions.
3. Include relevant examples, explanations, or anecdotes as appropriate for the style.
4. Ensure the content flows logically from introduction to conclusion.
5. Make the content engaging and valuable to readers.
${chapterDescription ? "6. Cover all points mentioned in the chapter description." : ""}

Format Guidelines:
- Start with a compelling opening paragraph.
- Use clear paragraph breaks for readability.
- Include subheadings if appropriate for the content length.
- End with a strong conclusion or transition to the next chapter.
- Write in plain text without markdown formatting.

Begin writing the chapter content now:
`;

    // ✅ Make the API call properly formatted
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a professional book writer AI." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // ✅ Extract AI-generated content
    const text = response.data?.choices?.[0]?.message?.content || "";

    if (!text) {
      console.error("Empty response from OpenRouter:", response.data);
      return res
        .status(500)
        .json({ Message: "No content received from AI model" });
    }

    // ✅ Return success response
    res.status(200).json({
      content: text,
    });
  } catch (error) {
    console.error(
      "Error generating chapter content:",
      error?.response?.data || error.message
    );
    res.status(500).json({
      Message: "Server Error during AI chapter generation",
      Error: error.message,
    });
  }
};

module.exports = {
  generateOutline,
  generateChapterContent,
};

