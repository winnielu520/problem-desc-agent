const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// The "AI" logic for generating structured descriptions
function generateStructuredDescription(question) {
    // In a real application, this would be a call to a powerful LLM.
    // Here, we simulate the AI's structured thinking process.
    // This structured approach ensures a consistent and high-quality output.
    
    // The core "prompt" or instruction for the AI.
    const prompt = `
        Analyze the user's question: "${question}".
        Based on this, generate a structured problem description with the following sections:
        - summary: A single, concise sentence that captures the core problem.
        - context: Background information explaining why this is a problem and its significance.
        - objective: A clear, measurable goal for what a successful solution looks like.
        - keyInformation: A bulleted list of critical data, constraints, or assumptions.
        - initialIdeas: (Optional) A bulleted list of potential starting points or solutions.
    `;

    // Simulate the AI's response based on the prompt.
    // This logic can be replaced with a real model call.
    // For now, we'll use keyword-based logic to provide a dynamic-feeling response.

    let summary = `Refine the core issue related to "${question}".`;
    let context = `The user is facing a challenge concerning "${question}". This is significant because it likely impacts key metrics or goals. A clear problem definition is the first step toward a solution.`;
    let objective = `Develop a clear and actionable plan to address the issue of "${question}".`;
    let keyInformation = ["Identify the root cause of the problem.", "Gather relevant data and metrics.", "Define the scope and boundaries of the problem."];
    let initialIdeas = ["Brainstorm potential solutions.", "Research how others have solved similar problems."];

    if (question.toLowerCase().includes('user engagement')) {
        summary = "Address the decline in user engagement within the application.";
        context = "The application is experiencing a noticeable drop in user interaction, which could lead to lower retention and revenue. Understanding the cause is critical.";
        objective = "Increase key user engagement metrics (e.g., daily active users, session duration) by 15% within the next quarter.";
        keyInformation = ["Analyze user activity data from the last 6 months.", "Identify user segments with the largest drop-off.", "Review recent app updates or market changes."];
        initialIdeas = ["Conduct user surveys or interviews.", "A/B test new features or UI changes.", "Launch a re-engagement campaign."];
    }

    return {
        summary,
        context,
        objective,
        keyInformation,
        initialIdeas
    };
}


app.post('/generate-description', (req, res) => {
    const { question } = req.body;

    if (!question) {
        return res.status(400).json({ error: 'Question is required' });
    }

    // Simulate a delay to mimic AI processing time
    setTimeout(() => {
        const description = generateStructuredDescription(question);
        res.json({ description });
    }, 1500);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
