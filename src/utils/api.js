async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  return response.json();
}

export function fetchQuestions(filters = {}) {
  const search = new URLSearchParams(filters).toString();
  return request(`/api/questions${search ? `?${search}` : ""}`);
}

export function generateExam(payload) {
  return request("/api/tests/generate", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function submitTest(payload) {
  return request("/api/submit-test", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function fetchAnalysis() {
  return request("/api/analysis");
}
