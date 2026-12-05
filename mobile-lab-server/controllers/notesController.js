const mongoose = require("mongoose");
const Note = require("../models/Note");

async function listNotes(req, res) {
  const notes = await Note.find();
  res.json(notes);
}

async function getNote(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  const note = await Note.findById(req.params.id);
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }
  res.json(note);
}

async function createNote(req, res) {
  const title = req.body?.title || req.body?.text;
  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }
  const note = await Note.create({ title: title });
  res.status(201).json(note);
}

async function updateNote(req, res) {
  const { title, text, done } = req.body || {};
  const nextTitle = title !== undefined ? title : text;
  if (nextTitle === undefined && done === undefined) {
    return res.status(400).json({ message: "send a title or done" });
  }
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  const updateFields = {};
  if (nextTitle !== undefined) updateFields.title = nextTitle;
  if (done !== undefined) updateFields.done = done;

  const note = await Note.findByIdAndUpdate(
    req.params.id,
    updateFields,
    { returnDocument: "after" }
  );
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }
  res.json(note);
}

async function deleteNote(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }
  res.json({ message: "Note deleted" });
}

module.exports = { listNotes, getNote, createNote, updateNote, deleteNote };