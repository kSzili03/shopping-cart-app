import React, { useState } from 'react';
import type { ContactFormValues } from '../../../types/Layout/Contact/ContactForm';

/**
 * Component: ContactForm
 *
 * A simple, type-safe contact form for collecting email and message inputs.
 * Provides inline feedback messages for success or error states.
 */
const ContactForm: React.FC = () => {
  // State for form values
  const [values, setValues] = useState<ContactFormValues>({ email: '', message: '' });

  // State for feedback messages (success or error)
  const [feedback, setFeedback] = useState<string | null>(null);

  /**
   * Handle input changes for both email and message fields.
   * Resets feedback on any change.
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setValues({ ...values, [id]: value });
    setFeedback(null); // Reset feedback
  };

  /**
   * Handle form submission.
   * Validates inputs and sets appropriate feedback message.
   */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!values.email || !values.message) {
      setFeedback('Please fill in both fields.');
      return;
    }

    // Show success feedback and reset form
    setFeedback('Your message has been sent successfully!');
    setValues({ email: '', message: '' });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card border-0 shadow-sm bg-light rounded-4 p-4"
    >
      {/* Email Input Field */}
      <div className="mb-4">
        <label htmlFor="email" className="form-label fs-5 fw-semibold">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={values.email}
          onChange={handleChange}
          className="form-control form-control-lg rounded-3 bg-light"
          placeholder="you@example.com"
        />
      </div>

      {/* Message Textarea Field */}
      <div className="mb-4">
        <label htmlFor="message" className="form-label fs-5 fw-semibold">
          Your Message
        </label>
        <textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={handleChange}
          className="form-control form-control-lg rounded-3 bg-light"
          placeholder="Write your message here..."
        />
      </div>

      {/* Feedback Message */}
      {feedback && (
        <div
          className={`mt-3 p-3 rounded-3 text-center fw-semibold ${
            feedback.includes('successfully')
              ? 'bg-success text-white border border-success'
              : 'bg-danger text-white border border-danger'
          }`}
          style={{ transition: 'all 0.3s ease' }}
        >
          {feedback.includes('successfully') ? '✔️ ' : '❌ '}
          {feedback}
        </div>
      )}

      {/* Submit Button */}
      <div className="d-grid mt-3">
        <button
          type="submit"
          className="btn btn-outline-dark btn-lg rounded-pill"
        >
          Submit Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
