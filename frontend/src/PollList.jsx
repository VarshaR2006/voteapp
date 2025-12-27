import React, { useEffect, useState } from 'react';
import { getPolls, votePoll, deletePoll } from './api';

const PollList = ({ refreshTrigger }) => {
    const [polls, setPolls] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPolls = async () => {
        try {
            const data = await getPolls();
            setPolls(data);
        } catch (error) {
            console.error('Error fetching polls:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPolls();
    }, [refreshTrigger]); // Refetch when trigger changes

    const handleVote = async (pollId, optionIndex) => {
        try {
            const updatedPoll = await votePoll(pollId, optionIndex);
            setPolls(polls.map(p => p._id === pollId ? updatedPoll : p));
        } catch (error) {
            console.error('Error voting:', error);
        }
    };

    const handleDelete = async (pollId, e) => {
        e.stopPropagation(); // Prevent triggering other click events if any
        if (window.confirm('Are you sure you want to delete this poll?')) {
            try {
                await deletePoll(pollId);
                setPolls(polls.filter(p => p._id !== pollId));
            } catch (error) {
                console.error('Error deleting poll:', error);
            }
        }
    };

    if (loading) return <div className="loading">Loading polls...</div>;

    return (
        <div className="poll-list">
            {polls.length === 0 ? (
                <div className="no-polls">No polls yet. Be the first to create one!</div>
            ) : (
                polls.map(poll => (
                    <div key={poll._id} className="poll-card card">
                        <h3 className="poll-question">{poll.question}</h3>
                        <div className="poll-options">
                            {poll.options.map((option, index) => {
                                const totalVotes = poll.options.reduce((acc, curr) => acc + curr.votes, 0);
                                const percentage = totalVotes === 0 ? 0 : Math.round((option.votes / totalVotes) * 100);

                                return (
                                    <div key={index} className="poll-option" onClick={() => handleVote(poll._id, index)}>
                                        <div className="option-info">
                                            <span className="option-text">{option.answer}</span>
                                            <span className="option-votes">{option.votes} votes ({percentage}%)</span>
                                        </div>
                                        <div className="progress-bar-bg">
                                            <div
                                                className="progress-bar-fill"
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="poll-footer">
                            <span>Total votes: {poll.options.reduce((acc, curr) => acc + curr.votes, 0)}</span>
                            <button
                                className="btn-remove btn-sm"
                                style={{ marginLeft: '1rem', padding: '0.2rem 0.6rem', fontSize: '0.9rem' }}
                                onClick={(e) => handleDelete(poll._id, e)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default PollList;
