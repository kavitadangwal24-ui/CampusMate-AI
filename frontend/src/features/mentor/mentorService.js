
const askMentor = async (question, onChunk) => {
  const token = localStorage.getItem("campusmate_token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/mentor/ask`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ question })
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Unable to connect to AI Mentor."
    );
  }

  if (!response.body) {
    throw new Error("Streaming is not supported by this browser.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";
  let fullAnswer = "";

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split("\n\n");
    buffer = events.pop() || "";

    for (const event of events) {
      const dataLine = event
        .split("\n")
        .find((line) => line.startsWith("data: "));

      if (!dataLine) continue;

      const data = dataLine.slice(6);

      if (data === "[DONE]") continue;

      const parsed = JSON.parse(data);

      if (parsed.error) {
        throw new Error(parsed.error);
      }

      if (parsed.text) {
        fullAnswer += parsed.text;
        onChunk(fullAnswer);
      }
    }
  }

  if (!fullAnswer.trim()) {
    throw new Error("AI did not return an answer.");
  }

  return fullAnswer;
};

const mentorService = {
  askMentor
};

export default mentorService;
