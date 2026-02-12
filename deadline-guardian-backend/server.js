const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// -----------------------------------
// Base Supabase Client (no user)
// -----------------------------------
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);


// -----------------------------------
// Create Supabase Client with User JWT
// -----------------------------------
const getUserClient = (token) => {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY,
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    }
  );
};


// -----------------------------------
// Authentication Middleware
// -----------------------------------
const authenticateUser = (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: "No token provided"
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        error: "Invalid token format"
      });
    }

    const decoded = jwt.decode(token);

    if (!decoded) {
      return res.status(401).json({
        error: "Invalid token"
      });
    }

    // Check expiration
    const currentTime = Math.floor(Date.now() / 1000);

    if (decoded.exp < currentTime) {
      return res.status(401).json({
        error: "JWT expired. Please login again."
      });
    }

    req.user = {
      id: decoded.sub,
      token: token
    };

    next();

  }
  catch (err) {

    console.error("AUTH ERROR:", err);

    return res.status(401).json({
      error: "Authentication failed"
    });

  }

};


// -----------------------------------
// Utility: Format Tasks
// -----------------------------------
const formatTasks = (tasks) => {

  const now = new Date();

  return tasks.map(task => {

    const deadline = new Date(task.deadline);
    const diff = deadline - now;

    let urgency = "low";

    if (diff < 0) urgency = "overdue";
    else if (diff <= 24 * 60 * 60 * 1000) urgency = "high";
    else if (diff <= 3 * 24 * 60 * 60 * 1000) urgency = "medium";

    const daysRemaining =
      Math.ceil(diff / (1000 * 60 * 60 * 24));

    return {

      ...task,

      urgency_level: urgency,

      time_remaining_days: daysRemaining

    };

  });

};


// -----------------------------------
// Root Route
// -----------------------------------
app.get("/", (req, res) => {

  res.json({
    message: "Deadline Guardian API Running 🚀"
  });

});

// -----------------------------------
// Login Route
// -----------------------------------
app.post("/auth/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password required"
      });
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      return res.status(401).json({
        error: error.message
      });
    }

    res.json({
      message: "Login successful",
      token: data.session.access_token,
      user: data.user
    });

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Create Task
// -----------------------------------
app.post("/tasks", authenticateUser, async (req, res) => {

  try {

    const {
      title,
      description,
      deadline,
      user_priority,
      status
    } = req.body;

    if (!title || !deadline) {

      return res.status(400).json({
        error: "Title and deadline required"
      });

    }

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .insert([{
          title,
          description,
          deadline,
          user_priority,
          status: status || "pending",
          user_id: req.user.id
        }])
        .select();

    if (error) {

      console.error(error);

      return res.status(500).json({
        error: error.message
      });

    }

    res.status(201).json({
      message: "Task created",
      task: data[0]
    });

  }
  catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Get All Tasks
// -----------------------------------
app.get("/tasks", authenticateUser, async (req, res) => {

  try {

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .select("*")
        .eq("user_id", req.user.id)
        .order("deadline", { ascending: true });

    if (error) {

      console.error(error);

      return res.status(500).json({
        error: error.message
      });

    }

    const formatted =
      formatTasks(data);

    res.json(formatted);

  }
  catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Urgent Tasks
// -----------------------------------
app.get("/tasks/urgent", authenticateUser, async (req, res) => {

  try {

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .select("*")
        .eq("user_id", req.user.id)
        .neq("status", "completed");

    if (error)
      return res.status(500).json({ error });

    const formatted =
      formatTasks(data);

    const urgent =
      formatted.filter(
        t => t.urgency_level === "high"
      );

    res.json(urgent);

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Upcoming Tasks
// -----------------------------------
app.get("/tasks/upcoming", authenticateUser, async (req, res) => {

  try {

    const days =
      parseInt(req.query.days) || 3;

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .select("*")
        .eq("user_id", req.user.id)
        .neq("status", "completed");

    if (error)
      return res.status(500).json({ error });

    const formatted =
      formatTasks(data);

    const upcoming =
      formatted.filter(t =>
        t.time_remaining_days > 1 &&
        t.time_remaining_days <= days
      );

    res.json(upcoming);

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Overdue Tasks
// -----------------------------------
app.get("/tasks/overdue", authenticateUser, async (req, res) => {

  try {

    const supabaseUser =
      getUserClient(req.user.token);

    const now =
      new Date().toISOString();

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .select("*")
        .lt("deadline", now)
        .neq("status", "completed");

    if (error)
      return res.status(500).json({ error });

    const formatted =
      formatTasks(data);

    res.json(formatted);

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Dashboard Summary
// -----------------------------------
app.get("/dashboard/summary", authenticateUser, async (req, res) => {

  try {

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .select("*")
        .eq("user_id", req.user.id);

    if (error)
      return res.status(500).json({ error });

    const formatted =
      formatTasks(data);

    res.json({

      highUrgency:
        formatted.filter(
          t => t.urgency_level === "high"
        ),

      upcoming:
        formatted.filter(
          t => t.urgency_level === "medium"
        ),

      overdue:
        formatted.filter(
          t => t.urgency_level === "overdue"
        )

    });

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// -----------------------------------
// Update Task
// -----------------------------------
app.patch("/tasks/:id", authenticateUser, async (req, res) => {

  try {

    const { id } =
      req.params;

    const { status } =
      req.body;

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .update({ status })
        .eq("id", id)
        .select();

    if (!data.length)
      return res.status(403)
        .json({ error: "Not allowed" });

    res.json({
      message: "Task updated",
      task: data[0]
    });

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

//To delete.

app.delete("/tasks/:id", authenticateUser, async (req, res) => {

  try {

    const { id } = req.params;

    const supabaseUser =
      getUserClient(req.user.token);

    const { data, error } =
      await supabaseUser
        .from("tasks")
        .delete()
        .eq("id", id)
        .eq("user_id", req.user.id)   // VERY IMPORTANT
        .select();

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({
        error: "Task not found or not owned by user"
      });
    }

    res.json({
      message: "Task deleted successfully",
      task: data[0]
    });

  }
  catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});




// -----------------------------------
// Start Server
// -----------------------------------
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});
