import express from "express";

const app = express();

// app.get("/", (req, res) => {
//   res.send("Server is ready");
// });

// get a list of 5 jokes
app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "A joke",
      content: "This is a joke",
    },
    {
      id: 2,
      title: "A joke 2",
      content: "This is a joke",
    },
    {
      id: 3,
      title: "A joke 3",
      content: "This is a joke",
    },
    {
      id: 4,
      title: "A joke 4",
      content: "This is a joke",
    },
    {
      id: 5,
      title: "A joke 5",
      content: "This is a joke",
    },
  ];

  res.json(jokes); // ✅ use res.json for arrays/objects
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
