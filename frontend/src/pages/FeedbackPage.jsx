import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle,
  Lock,
  MapPin,
  Calendar,
  Loader2,
} from "lucide-react";

const FeedbackPage = ({ onNavigate, userToken }) => {
  const [pendingTrips, setPendingTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState("");

  const [rating, setRating] = useState(0); // 1-5 Actual Safety Rating
  const [accuracy, setAccuracy] = useState(""); // Was the AI accurate?
  const [feedback, setFeedback] = useState(""); // Text details

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  // Fetch pending trips when the page loads
  useEffect(() => {
    if (!userToken) return;

    const fetchPendingFeedback = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/pending-feedback",
          {
            headers: { Authorization: `Bearer ${userToken}` },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch pending trips");

        const data = await response.json();
        setPendingTrips(data);
        if (data.length > 0) {
          setSelectedTripId(data[0]._id); // Auto-select the first one
        }
      } catch (err) {
        console.error(err);
        setError("Could not load pending feedback requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchPendingFeedback();
  }, [userToken]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTripId || rating === 0) {
      setError("Please select a trip and provide a star rating.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/submit-feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({
            check_id: selectedTripId,
            actual_rating: rating,
            accuracy_rating: accuracy,
            feedback_text: feedback,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to submit feedback");

      setSubmitted(true);

      // Remove the submitted trip from the local list
      setPendingTrips((prev) => prev.filter((t) => t._id !== selectedTripId));

      // Reset form after 3 seconds to allow more feedback
      setTimeout(() => {
        setSubmitted(false);
        setRating(0);
        setAccuracy("");
        setFeedback("");
        // Auto-select the next available trip
        const remaining = pendingTrips.filter((t) => t._id !== selectedTripId);
        if (remaining.length > 0) setSelectedTripId(remaining[0]._id);
        else setSelectedTripId("");
      }, 3000);
    } catch (err) {
      setError("Failed to save feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // 1. Check if user is logged in
  if (!userToken) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 p-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Login Required
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Please log in to view and provide feedback on your past trips.
          </p>
          <button
            onClick={() => onNavigate("auth")}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition-all shadow-lg shadow-indigo-500/25"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Post-Travel Safety Feedback
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Help train our AI by validating how safe your actual trip was!
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading your past trips...</p>
        </div>
      ) : pendingTrips.length === 0 && !submitted ? (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 p-12 text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-slate-400 dark:text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            You're All Caught Up!
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            You don't have any pending feedback for past trips. Check back after
            your next journey!
          </p>
        </div>
      ) : submitted ? (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 p-12 text-center animate-scale-in">
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Thank You!</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Your real-world data helps make travel safer for everyone.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700 p-8 animate-fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Trip Selection Dropdown */}
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Which trip are you reviewing?
              </label>
              <select
                required
                value={selectedTripId}
                onChange={(e) => setSelectedTripId(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 outline-none transition-all font-medium text-slate-900 dark:text-white"
              >
                {pendingTrips.map((trip) => (
                  <option key={trip._id} value={trip._id}>
                    {trip.district}, {trip.state} (Travel Date:{" "}
                    {trip.travel_date})
                  </option>
                ))}
              </select>

              {/* Show context of what the AI predicted originally */}
              {selectedTripId && (
                <div className="mt-3 text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 px-2 py-1 rounded font-semibold">
                    Original Prediction:{" "}
                    {
                      pendingTrips.find((t) => t._id === selectedTripId)
                        ?.prediction?.safety_level
                    }
                  </span>
                </div>
              )}
            </div>

            {/* Star Rating - Actual Experience */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 text-center">
                How safe did you actually feel during this trip?
              </label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110 focus:outline-none"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200 dark:text-slate-600"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-2 max-w-[250px] mx-auto">
                <span>Very Unsafe</span>
                <span>Very Safe</span>
              </div>
            </div>

            {/* AI Accuracy Validation */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Was our AI Safety Prediction accurate?
              </label>
              <select
                required
                value={accuracy}
                onChange={(e) => setAccuracy(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 outline-none transition-all bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="">Select an option</option>
                <option value="highly-accurate">
                  Yes, it was highly accurate
                </option>
                <option value="partially-accurate">Partially accurate</option>
                <option value="inaccurate-safer">
                  No, it was actually SAFER than predicted
                </option>
                <option value="inaccurate-worse">
                  No, it was actually WORSE than predicted
                </option>
              </select>
            </div>

            {/* Qualitative Feedback Text */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                What specifically made you feel safe (or unsafe)?
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows="4"
                placeholder="E.g., Well-lit streets, helpful locals, or encountered pickpockets..."
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 outline-none transition-all resize-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>

            {error && (
              <p className="text-red-600 dark:text-red-400 text-sm text-center font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || rating === 0}
              className="w-full px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200 font-semibold text-lg shadow-lg shadow-indigo-500/20 disabled:from-slate-300 disabled:to-slate-300 dark:disabled:from-slate-700 dark:disabled:to-slate-700 flex justify-center items-center"
            >
              {submitting ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                "Submit Feedback"
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;
