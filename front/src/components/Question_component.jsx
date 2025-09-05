import React, { useEffect, useState } from 'react'
import { FaQuestionCircle, FaRegCalendarAlt, FaUser } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { question_like } from '../redux/slices/questionSlice';
import { Navigate, useNavigate } from 'react-router-dom';
import { AiFillLike, AiOutlineLike } from 'react-icons/ai';
import { MdQuestionAnswer } from "react-icons/md";
import "./questionComponent.css"
function Question_component({ question }) {
  const { userInfo, is_user_login } = useSelector(state => state.userAuth);
  const dispatch = useDispatch();
  const [isLike, setIsLike] = useState(false);
  const [likes, setLikes] = useState(0);
  const [goLogin, setGoLogin] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (question && userInfo) {
      setIsLike(question.like.includes(userInfo._id));
      setLikes(question.like.length);
    }
  }, [question, userInfo]);

  const handleLike = () => {
    if (!is_user_login) {
      setGoLogin(true);
      return;
    }
    if (isLike) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setIsLike(!isLike);
    dispatch(question_like({ question_id: question._id }))
  }

  if (goLogin) {
    return <Navigate to="/user/login" />
  }

  return (
    <div className="question-card">
      <div className="question-header">
        <FaUser className="question-author-icon" />
        <span className="question-author">{question.author.username}</span>
      </div>

      <div className="question-body">
        <FaQuestionCircle className="question-icon" />
        <p className="question-text">{question.question}</p>
      </div>

      <div className="question-footer">
        <div className="question-action">
          <button className="like-btn" onClick={handleLike}>
            {isLike ? <AiFillLike /> : <AiOutlineLike />}
          </button>
          <span>{likes}</span>
        </div>

        <div className="question-action">
          <button
            className="answer-btn"
            onClick={() => navigate(`/home/answer/${question._id}/${question.question}`)}
          >
            <MdQuestionAnswer />
          </button>
          <span>{question.answer.length}</span>
        </div>

        <div className="question-date">
          <FaRegCalendarAlt className="date-icon" />
          <span>{new Date(question.createAt).toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

export default Question_component;
