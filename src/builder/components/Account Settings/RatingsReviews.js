import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftNav from "../../components/common/LeftNav";
import TopNav from "../../components/common/TopNav";
import leadleft from "../../assets/img/lead-left.svg";
import like from "../../assets/img/like.svg";
import dislike from "../../assets/img/dislike.svg";
import normallike from "../../assets/img/normallike.svg";
import normaldislike from "../../assets/img/normaldislike.svg";
import togglelike from "../../assets/img/togglelike.svg";
import toggledislike from "../../assets/img/toggledislike.svg";
import "../../assets/styles/Ratings.css";

export default function Ratings() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [likeStatus, setLikeStatus] = useState(null);

  const reviews = [
    {
      id: 1,
      name: "Neha Sharma",
      date: "May 12, 2025",
      text: "Rajesh and his team were incredibly helpful throughout our property search. They understood our requirements perfectly and showed us properties that matched our needs. The transaction was smooth and hassle-free.",
      liked: true,
    },
    {
      id: 2,
      name: "Amit Verma",
      date: "May 14, 2025",
      text: "Professional and responsive! Rajesh's team made the buying process easy and transparent.",
      liked: true,
    },
    {
      id: 3,
      name: "Priya Nair",
      date: "May 20, 2025",
      text: "Not satisfied with the options shown. They didn’t match my budget expectations.",
      liked: false,
    },
    {
      id: 4,
      name: "Karan Mehta",
      date: "May 22, 2025",
      text: "Rajesh helped us close our dream apartment. Highly recommended for first-time buyers!",
      liked: true,
    },
  ];

  const totalLikes = reviews.filter((r) => r.liked).length;
  const totalDislikes = reviews.length - totalLikes;
  const total = reviews.length;
  const likePercent = (totalLikes / total) * 100;
  const dislikePercent = (totalDislikes / total) * 100;

  const filteredReviews =
    filter === "all"
      ? reviews
      : filter === "liked"
      ? reviews.filter((r) => r.liked)
      : reviews.filter((r) => !r.liked);

  const handleFilterClick = (type) => {
    setFilter((prev) => (prev === type ? "all" : type));
  };

  const handleSubmitReview = () => {
    console.log({
      liked: likeStatus === "like",
      text: reviewText,
    });
    setShowModal(false);
    setReviewText("");
    setLikeStatus(null);
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-3">
          <div className="crm-openlead-container p-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="ratings-title">
                <img
                  src={leadleft}
                  className="me-2 back-icon"
                  alt="back"
                  onClick={() => navigate(-1)}
                />
                Reviews
              </h5>
            </div>

            {/* Like / Dislike Toggles */}
            <div className="review-summary">
              <div className="toggle-row mb-3">
                <div className="toggle-group">
                  {/* Like Toggle */}
                  <div
                    className={`switch-toggle ${
                      filter === "liked" ? "on-like" : ""
                    }`}
                    onClick={() => handleFilterClick("liked")}
                  >
                    <div className="switch-track px-2"></div>
                    <div className="switch-thumb">
                      <img src={togglelike} alt="like" />
                    </div>
                    <span className="switch-count">{totalLikes}</span>
                  </div>

                  {/* Dislike Toggle */}
                  <div
                    className={`switch-toggle ${
                      filter === "disliked" ? "on-dislike" : ""
                    }`}
                    onClick={() => handleFilterClick("disliked")}
                  >
                    <div className="switch-track"></div>
                    <div className="switch-thumb">
                      <img src={toggledislike} alt="dislike" />
                    </div>
                    <span className="switch-count">{totalDislikes}</span>
                  </div>
                </div>

                {/* Add Review Button */}
                {/* <button
                  className="add-review-btn"
                  onClick={() => setShowModal(true)}
                >
                  Add Reviews
                </button> */}
              </div>

              {/* Progress Bar */}
              <div className="progress-bar-container mb-4">
                <div
                  className="progress-like"
                  style={{ width: `${likePercent}%` }}
                ></div>
                <div
                  className="progress-dislike"
                  style={{ width: `${dislikePercent}%` }}
                ></div>
              </div>
            </div>

            {/* Reviews List */}
            {filteredReviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <img
                      src={`https://randomuser.me/api/portraits/${
                        review.liked ? "women" : "men"
                      }/${review.id * 10}.jpg`}
                      alt={review.name}
                      className="review-avatar"
                    />
                    <span className="reviewer-name">{review.name}</span>
                  </div>

                  <img
                    src={review.liked ? like : dislike}
                    alt="like/dislike"
                    className="review-thumb-right"
                  />
                </div>

                <p className="review-text">{review.text}</p>

                <div className="review-footer">
                  <div className="review-date">{review.date}</div>
                </div>
              </div>
            ))}

            <div className="text-end">
              <button className="view-all-btn">
                <span className="view-all-btntext"> View All Reviews</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Modal Section ===== */}
{showModal && (
  <div
    className="ratings-modal-overlay"
    onClick={() => setShowModal(false)}
  >
    <div
      className="ratings-modal-container"
      onClick={(e) => e.stopPropagation()}
    >
      <h6 className="ratings-modal-title">Drop a review</h6>

      <div className="ratings-modal-like-section">
        {/* Like Button */}
        <div
          className={`ratings-like-option ${
            likeStatus === "like" ? "selected" : ""
          }`}
          onClick={() => setLikeStatus("like")}
        >
          <img
            src={likeStatus === "like" ? like : normallike}
            alt="like"
            className="ratings-like-icon"
          />
          <span>Like</span>
        </div>

        {/* Dislike Button */}
        <div
          className={`ratings-dislike-option ${
            likeStatus === "dislike" ? "selected" : ""
          }`}
          onClick={() => setLikeStatus("dislike")}
        >
          <img
            src={likeStatus === "dislike" ? dislike : normaldislike}
            alt="dislike"
            className="ratings-dislike-icon"
          />
          <span>Dislike</span>
        </div>
      </div>

      <div className="ratings-modal-input">
        <label className="enter-review">Enter review</label>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Type Here"
        />
      </div>

      <button
        className="ratings-modal-submit-btn"
        onClick={handleSubmitReview}
      >
        Submit
      </button>
    </div>
  </div>
)}


    </div>
  );
}
