const express = require('express');
const router = express.Router();
const Poll = require('../models/Poll');

// @desc    Get all polls
// @route   GET /api/polls
router.get('/', async (req, res) => {
    try {
        const polls = await Poll.find().sort({ createdAt: -1 });
        res.json(polls);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Create a poll
// @route   POST /api/polls
router.post('/', async (req, res) => {
    const { question, options } = req.body;

    if (!question || !options || options.length === 0) {
        return res.status(400).json({ message: 'Please provide a question and at least one option.' });
    }

    const formattedOptions = options.map(opt => ({ answer: opt, votes: 0 }));

    const poll = new Poll({
        question,
        options: formattedOptions
    });

    try {
        const newPoll = await poll.save();
        res.status(201).json(newPoll);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @desc    Vote on a poll option
// @route   POST /api/polls/:id/vote
router.post('/:id/vote', async (req, res) => {
    const { optionIndex } = req.body;

    try {
        const poll = await Poll.findById(req.params.id);
        if (!poll) {
            return res.status(404).json({ message: 'Poll not found' });
        }

        if (optionIndex < 0 || optionIndex >= poll.options.length) {
            return res.status(400).json({ message: 'Invalid option index' });
        }

        // Increment votes using MongoDB atomic operator could be better, but array index update:
        // Using $inc on specific index
        poll.options[optionIndex].votes += 1;
        await poll.save();

        // Alternatively using findByIdAndUpdate for atomicity:
        // await Poll.updateOne(
        //   { _id: req.params.id },
        //   { $inc: { [`options.${optionIndex}.votes`]: 1 } }
        // );
        // But fetching updated poll is needed for frontend update usually.

        res.json(poll);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Delete a poll
// @route   DELETE /api/polls/:id
router.delete('/:id', async (req, res) => {
    try {
        const result = await Poll.findOneAndDelete({ _id: req.params.id });
        if (!result) {
            return res.status(404).json({ message: 'Poll not found' });
        }
        res.json({ message: 'Poll deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;