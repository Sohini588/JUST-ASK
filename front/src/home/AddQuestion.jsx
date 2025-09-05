import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { FaPlus, FaRegLightbulb, FaArrowLeft } from "react-icons/fa";  
import { add_question, reloadAll } from '../redux/slices/questionSlice';
import { Navigate, useNavigate } from 'react-router-dom';
import "./addQuestion.css"
export default function AddQuestion() {
  const [question, setQuestion] = useState("");
  const [word, setWord] = useState("");
  const [keyOwrds, setKeyWords] = useState([]);
  const [err, setErr] = useState("")
  const { is_question_loding, question_error, question_post_success } = useSelector(state => state.Question);
  const { is_user_login } = useSelector(state => state.userAuth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddkeyWord = () => {
    if (word) {
      setKeyWords([...keyOwrds, word]);
      setWord("");
      setErr("");
    }
  }

  const handleSubmit = () => {
    if (question.length < 5) {
      setErr("Add a valid question");
    } else if (keyOwrds.length === 0) {
      setErr("Add some keyword");
    } else {
      dispatch(add_question({ question, key_word: keyOwrds }));
      setErr("");
      setQuestion("");
      setKeyWords([]);
    }
  }

  useEffect(() => {
    dispatch(reloadAll())
  }, [])

  if (!is_user_login) {
    return <Navigate to="/user/login" />
  }

  return (
    <div className="addQuestion-container">
      <h2 className="addQuestion-title"><FaRegLightbulb /> Ask Anything</h2>

      <div className="addQuestion-box">
        <label className="addQuestion-label">Add your Query</label>
        <textarea
          className="addQuestion-textarea"
          placeholder='Your query...'
          rows="5"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <label className="addQuestion-label">Add keyword for better response</label>
        <div className="keyword-input-wrapper">
          <input
            className="addQuestion-input"
            type="text"
            placeholder="Keywords..."
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
          <button className="keyword-btn" onClick={handleAddkeyWord}><FaPlus size={15} color="white" /></button>
        </div>

        <div className="keywords-list">
          {keyOwrds.map((word, i) => (
            <span key={i} className="keyword-item">{word}</span>
          ))}
        </div>

        {err && <p className="addQuestion-error">{err}</p>}

        <button
          className="addQuestion-submit"
          onClick={handleSubmit}
          disabled={is_question_loding}
        >
          {is_question_loding ? "Posting..." : "Post"}
        </button>

        {question_error && <p className="addQuestion-error">{question_error}</p>}

        {question_post_success && (
          <div className="addQuestion-success">
            <p>{question_post_success}</p>
            <button
              className="go-back-btn"
              onClick={() => navigate("/home/questions")}
            >
              <FaArrowLeft /> Go Back
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
