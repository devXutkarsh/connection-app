const express = require('express')

const app = express()

const jokes = [
  {
    id: 1,
    title: "Programmer's Diet",
    summary: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 2,
    title: "Debugging Life",
    summary: "I told my computer I needed a break, and it said: No problem — I'll go to sleep."
  },
  {
    id: 3,
    title: "Frontend vs Backend",
    summary: "Frontend developers make things look good. Backend developers make things work. Full-stack developers fix everything at 2 AM."
  },
  {
    id: 4,
    title: "AI Humor",
    summary: "I asked AI to tell me a joke about humans… it said: 'Error 404: Intelligence not found.'"
  },
  {
    id: 5,
    title: "Stack Overflow",
    summary: "I don’t always test my code, but when I do, I do it in production."
  }
];
app.get('/api/jokes', (req, res) => {
  res.send(jokes)
})

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log("server is running..")
})