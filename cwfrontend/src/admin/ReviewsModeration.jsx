import React, { useState, useEffect } from 'react';
import { FiCheck, FiX, FiStar } from 'react-icons/fi';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const ReviewsModeration = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingReviews = async () => {
    try {
      const res = await axios.get('/api/admin/reviews/pending');
      setReviews(res.data.reviews);
    } catch (error) {
      toast.error('Failed to load reviews');
      console.error('Reviews error:', error);
    } finally {
      setLoading(false);
    }
  };

  const moderateReview = async (id, action) => {
    try {
      await axios.patch(`/api/admin/reviews/${id}`, { action });
      setReviews(reviews.filter(review => review.id !== id));
      toast.success(`Review ${action === 'approve' ? 'approved' : 'rejected'}`);
    } catch (error) {
      toast.error(`Failed to ${action} review`);
      console.error('Moderation error:', error);
    }
  };

  useEffect(() => {
    fetchPendingReviews();
  }, []);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Reviews Moderation</h2>
      
      {loading ? (
        <div className="text-center py-12">Loading pending reviews...</div>
      ) : reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="border rounded-lg p-4 dark:border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium dark:text-white">{review.user.username}</h4>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FiStar 
                        key={i}
                        className={`${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} w-4 h-4`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4">{review.comment}</p>
              
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => moderateReview(review.id, 'approve')}
                  className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  <FiCheck /> Approve
                </button>
                <button
                  onClick={() => moderateReview(review.id, 'reject')}
                  className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  <FiX /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No pending reviews to moderate
        </div>
      )}
    </div>
  );
};

export default ReviewsModeration;