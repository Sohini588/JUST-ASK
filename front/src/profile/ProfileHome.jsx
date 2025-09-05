import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { user_all_info } from '../redux/slices/profileSlice'
import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import Loader from '../components/Loader';
import "./profileHome.css"
import { FaQuestionCircle, FaCommentDots } from "react-icons/fa";



function ProfileHome() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { is_profile_loding, userAllQuestions, userAllAnswers } = useSelector(state => state.Profile);
  const { is_user_login, userInfo } = useSelector(state => state.userAuth);

  useEffect(() => {
    dispatch(user_all_info("abcd"));
  }, [])


  if (!is_user_login) {
    return <Navigate to="/user/login" />
  }

  return (
    <div className="profile-container">

      <div className="profile-header">
        <FaUser size={50} className="profile-avatar" />
        <p className="profile-username">{userInfo.username}</p>
      </div>


      <div className="profile-loader">
        {is_profile_loding && <Loader size={50} />}
      </div>


      <div className="profile-content">

        <div className="profile-section">



          <h2 className="section-title">My Querys</h2>
          {userAllQuestions.length === 0 ? (
            <span className="empty-msg">You have not posted  any question yet</span>
          ) : (
            userAllQuestions.map((question) => (
              <div key={question._id} className="item-card" onClick={() => navigate(`/home/answer/${question._id}/${question.question}`)}>
              <div className="item-title" >
                <FaQuestionCircle className="icon"/>
                {question.question}
                </div>

                <div className="item-meta">

                  <span>👍 {question.like.length}</span>

                  <span><FaCommentDots className="icon" /> {question.answer.length}</span>


                  <span>📅 {(new Date(question.createAt)).toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </div>


        <div className="profile-section">
          <h2 className="section-title">My Responses</h2>
          {userAllAnswers.length === 0 ? (
            <span className="empty-msg">You have not posted any answer yet</span>
          ) : (
            userAllAnswers.map((answer) => (
              <div
                key={answer._id}

                className="item-card"
                onClick={() => navigate(`/home/answer/${answer.question._id}/${answer.question.question}`)}
              >
                <div className="item-title">
                  <FaQuestionCircle />


                  <span>{answer.question.question}</span>
                </div>
                <div className="item-body">
                  {answer.answer}
                </div>
                <div className="item-meta">


                  <span>👍 {answer.like.length}</span>

                  <span>📅 {(new Date(answer.createAt)).toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfileHome