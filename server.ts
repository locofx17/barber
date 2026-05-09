import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import cron from "node-cron";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;
const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

if (!fs.existsSync(BOOKINGS_FILE)) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([]));
}

app.use(express.json());

// API: Save booking
app.post("/api/bookings", (req, res) => {
  try {
    const newBooking = req.body;
    const bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
    
    // Check if date is in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(newBooking.date);
    if (bookingDate < today) {
      return res.status(400).json({ success: false, error: "Cannot book rituals in the past." });
    }

    // Check availability
    const isTaken = bookings.find((b: any) => b.date === newBooking.date && b.time === newBooking.time && b.status !== 'cancelled');
    if (isTaken) {
      return res.status(409).json({ success: false, error: "This slot is already reserved by another seeker. Please pick another symmetry." });
    }

    const booking = {
      ...newBooking,
      id: Date.now().toString(),
      reminderSent: false,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };
    
    bookings.push(booking);
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    
    res.json({ success: true, booking });
  } catch (error) {
    console.error("Error saving booking:", error);
    res.status(500).json({ success: false, error: "Failed to save booking" });
  }
});

// API: Get bookings
app.get("/api/bookings", (req, res) => {
  try {
    const bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// API: Update booking (Reschedule)
app.put("/api/bookings/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
    
    const index = bookings.findIndex((b: any) => b.id === id);
    if (index === -1) return res.status(404).json({ error: "Booking not found" });
    
    // Check if new date is in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(updates.date);
    if (bookingDate < today) {
      return res.status(400).json({ success: false, error: "Cannot reschedule to a past date." });
    }

    // Check availability for the new slot
    const isTaken = bookings.find((b: any) => 
      b.id !== id && 
      b.date === updates.date && 
      b.time === updates.time && 
      b.status !== 'cancelled'
    );
    if (isTaken) {
      return res.status(409).json({ success: false, error: "The new slot is already reserved. Please select another time." });
    }

    bookings[index] = { ...bookings[index], ...updates, updatedAt: new Date().toISOString() };
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    
    res.json({ success: true, booking: bookings[index] });
  } catch (error) {
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// API: Cancel booking
app.delete("/api/bookings/:id", (req, res) => {
  try {
    const { id } = req.params;
    const bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
    
    const index = bookings.findIndex((b: any) => b.id === id);
    if (index === -1) return res.status(404).json({ error: "Booking not found" });
    
    bookings[index].status = "cancelled";
    bookings[index].updatedAt = new Date().toISOString();
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    
    res.json({ success: true, booking: bookings[index] });
  } catch (error) {
    res.status(500).json({ error: "Failed to cancel booking" });
  }
});

const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");
if (!fs.existsSync(REVIEWS_FILE)) {
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify([]));
}

// API: Save review
app.post("/api/reviews", (req, res) => {
  try {
    const review = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const reviews = JSON.parse(fs.readFileSync(REVIEWS_FILE, "utf-8"));
    reviews.push(review);
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2));
    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ error: "Failed to save review" });
  }
});

// API: Get reviews
app.get("/api/reviews", (req, res) => {
  try {
    const reviews = JSON.parse(fs.readFileSync(REVIEWS_FILE, "utf-8"));
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Setup Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendReminder(booking: any) {
  const mailOptions = {
    from: `"BigSpot Barber" <${process.env.EMAIL_USER || 'no-reply@bigspot.com'}>`,
    to: booking.email,
    subject: "Appointment Reminder - BigSpot Barber",
    text: `Hello ${booking.name},\n\nThis is a reminder for your upcoming ${booking.ritual} (${booking.tier}) appointment on ${booking.date} at ${booking.time}.\n\nWe look forward to seeing you!\n\nBest regards,\nBigSpot Barber Team`,
    html: `
      <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee;">
        <h2 style="color: #c5a059; border-bottom: 2px solid #c5a059; padding-bottom: 10px;">Appointment Reminder</h2>
        <p>Hello <strong>${booking.name}</strong>,</p>
        <p>This is a reminder for your upcoming <strong>${booking.ritual}</strong> (${booking.tier}) appointment at BigSpot Barber.</p>
        <div style="background: #f9f9f9; padding: 15px; margin: 20px 0; border-left: 4px solid #c5a059;">
          <p style="margin: 5px 0;"><strong>Date:</strong> ${booking.date}</p>
          <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.time}</p>
        </div>
        <p>Please arrive 10 minutes early for preparation. If you need to reschedule, please contact us via phone or WhatsApp.</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #999; text-align: center;">BigSpot Barber — Established 2014 — Wellness District</p>
      </div>
    `
  };

  try {
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log(`Reminder email sent to ${booking.email}`);
    } else {
      console.warn(`[Reminder Simulation] Email not configured. Would have sent to: ${booking.email}`);
    }
    return true;
  } catch (error) {
    console.error(`Error sending email to ${booking.email}:`, error);
    return false;
  }
}

// Cron: Check every hour for appointments roughly 45 hours away
cron.schedule("0 * * * *", async () => {
  console.log("Running automated reminder check...");
  try {
    const bookingsData = fs.readFileSync(BOOKINGS_FILE, "utf-8");
    const bookings = JSON.parse(bookingsData);
    const now = new Date();
    
    let modified = false;
    
    for (const booking of bookings) {
      if (booking.reminderSent) continue;
      
      try {
        // Parse booking date and time
        const [timeStr, period] = booking.time.split(' ');
        let [hours, minutes] = timeStr.split(':').map(Number);
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        
        const appointmentDate = new Date(`${booking.date}T${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`);
        
        const diffMs = appointmentDate.getTime() - now.getTime();
        const diffHours = diffMs / (1000 * 60 * 60);
        
        // Window: 44.5 to 45.5 hours away
        if (diffHours > 0 && diffHours <= 45.5 && diffHours >= 44.5) {
          const sent = await sendReminder(booking);
          if (sent) {
            booking.reminderSent = true;
            modified = true;
          }
        }
      } catch (e) {
        console.error("Error processing booking for reminder:", booking.id, e);
      }
    }
    
    if (modified) {
      fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
    }
  } catch (error) {
    console.error("Cron job error:", error);
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
