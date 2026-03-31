import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Placeholder API for Registration
  app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;
    console.log("Registration attempt:", { email, name });
    
    // Here the user can later add SMTP logic to send verification emails
    // For now, we'll just return a success message
    res.json({ 
      success: true, 
      message: "Account created successfully! (SMTP integration pending)" 
    });
  });

  // Placeholder API for Login
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    console.log("Login attempt:", email);
    res.json({ 
      success: true, 
      user: { email, name: "User" },
      token: "mock-jwt-token"
    });
  });

  // Placeholder API for Forgot Password
  app.post("/api/auth/forgot-password", (req, res) => {
    const { email } = req.body;
    console.log("Password reset request for:", email);
    
    // Here the user can later add SMTP logic to send reset emails
    res.json({ 
      success: true, 
      message: "If an account exists with this email, a password reset link has been sent." 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
