import express from "express";
import db, {
  createEvent,
  deleteEventById,
  getAllEvents,
  getEventById,
  getUserEvents,
  registerUserToEvent,
} from "../data/db.js";

const router = express.Router();

router.get("/events", (req, res) => {
  const events = getAllEvents();
  res.json(events);
});

router.post("/events", (req, res) => {
  const { name, date, location, description } = req.body;
  try {
    const event = createEvent(name, date, location, description);
    res.json({ message: "Event created", eventId: event.lastInsertRowid });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/events/:id/register", (req, res) => {
  const eventId = +req.params.id;
  const userId = +req.body.userId; 

  if (!userId) return res.status(401).json({ error: "Not logged in" });

  try {
    registerUserToEvent(eventId, userId);
    res.json({ message: "User registered for event!" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/myevents", (req, res) => {
  const userId = +req.query.userId; 

  if (isNaN(userId)) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  const events = getUserEvents(userId);
  res.json(events);
});

router.delete("/events/:id",(req,res)=>{
  let eventId = +req.params.id
  let eventById = getEventById(eventId)
  if(!eventById){
    res.status(400).json({message: "No event was found with that id"})
  }
  else{
    try{
      deleteEventById(eventId)
      res.status(200).json({message: "Event was deleted"})
    }catch(err){
      res.json({error: err.message})
    }
  }
})

export default router;
