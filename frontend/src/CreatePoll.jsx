import React, { useState } from 'react';
import { createPoll } from './api';

const CreatePoll = ({ onPollCreated }) => {
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState(['', '']);
    const [error, setError] = useState('');

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const addOption = () => {
        setOptions([...options, '']);
    };

    const removeOption = (index) => {
        if (options.length > 2) {
            const newOptions = options.filter((_, i) => i !== index);
            setOptions(newOptions);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const filteredOptions = options.filter(opt => opt.trim() !== '');

        if (!question.trim()) {
            setError('Question is required');
            return;
        }
        if (filteredOptions.length < 2) {
            setError('At least two options are required');
            return;
        }

        try {
            await createPoll({ question, options: filteredOptions });
            setQuestion('');
            setOptions(['', '']);
            if (onPollCreated) onPollCreated();
        } catch (err) {
            setError('Failed to create poll');
            console.error(err);
        }
    };

    return (
        <div className="create-poll-container card">
            <h2>Create a New Poll</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Question</label>
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="What do you want to ask?"
                        className="input-field"
                    />
                </div>
                <div className="form-group">
                    <label>Options</label>
                    {options.map((option, index) => (
                        <div key={index} className="option-input-group">
                            <input
                                type="text"
                                value={option}
                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                placeholder={`Option ${index + 1}`}
                                className="input-field"
                            />
                            {options.length > 2 && (
                                <button type="button" onClick={() => removeOption(index)} className="btn-remove">
                                    &times;
                                </button>
                            )}
                        </div>
                    ))}
                    <button type="button" onClick={addOption} className="btn-secondary btn-sm">
                        + Add Option
                    </button>
                </div>
                <button type="submit" className="btn-primary">Create Poll</button>
            </form>
        </div>
    );
};

export default CreatePoll;
