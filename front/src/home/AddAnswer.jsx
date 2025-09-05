import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { answer_add, resetData } from '../redux/slices/answerSlice';
import { FaArrowLeft, FaQuestionCircle } from 'react-icons/fa';
import './addAnswer.css' // new CSS file

function AddAnswer() {
  const [answer, setAnswer] = useState("");
  const [ansErr, setAnsErr] = useState("");
  const { question, question_id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { is_answer_loding, answer_error, answer_post_success } = useSelector(state => state.Answer);
  const { is_user_login } = useSelector(state => state.userAuth);

  const handlePost = () => {
    if (answer.length < 3) {
      setAnsErr("You need to write something to post");
    } else {
      dispatch(answer_add({ question_id, answer }));
      setAnsErr("");
      setAnswer("")
    }
  }

  useEffect(() => {
    dispatch(resetData());
  }, [dispatch]);

  if (!is_user_login) return <Navigate to="/user/login" />

  return (
    <div className="addAnswer-container">

      {/* Question Title */}
      <h2 className="addAnswer-title">
        <FaQuestionCircle /> {question}
      </h2>

      {/* Answer Box */}
      <div className="addAnswer-box">
        <label className="addAnswer-label">Your Response</label>
        <textarea
          className="addAnswer-textarea"
          placeholder="Type your answer here..."
          rows="18"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        {/* Error */}
        {ansErr && <div className="addAnswer-error">{ansErr}</div>}

        {/* Submit Button */}
        <button
          className="addAnswer-submit"
          onClick={handlePost}
          disabled={is_answer_loding}
        >
          {is_answer_loding ? "Posting..." : "Post"}
        </button>
      </div>

      {/* Response/Error/Success Messages */}
      <div className="addAnswer-box" style={{ marginTop: '15px' }}>
        {answer_error && <div className="addAnswer-error">{answer_error}</div>}

        {answer_post_success && (
          <div className="addAnswer-success">
            <p>{answer_post_success}</p>
            <button
              className="addAnswer-goBack"
              onClick={() => navigate(`/home/answer/${question_id}/${question}`)}
            >
              <FaArrowLeft /> Go Back
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AddAnswer
