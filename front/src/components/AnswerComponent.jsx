import React, { useEffect, useState } from 'react'
import { FaUser } from 'react-icons/fa'
import "./AnswerComponent.css"
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AiOutlineLike, AiFillLike } from 'react-icons/ai'
import { answer_like } from '../redux/slices/answerSlice';

function AnswerComponent({answer}) {
  const [isLike,setIsLike]=useState(false);
  const dispatch=useDispatch();
  const {userInfo,is_user_login,allAnswersData}=useSelector(state=>state.userAuth);
  const navigate=useNavigate()
const [expanded, setExpanded] = useState(false);

  useEffect(()=>{
    if(is_user_login && userInfo){
      setIsLike(answer.like.includes(userInfo._id))
    }
  },[answer,userInfo,is_user_login,allAnswersData])

  const handleLike=()=>{
    if(!is_user_login){
      return navigate("/user/login")
    }
    if(is_user_login && userInfo){
      dispatch(answer_like({answer_id:answer._id,user_id:userInfo._id}))
    }
  }

  return (
    <div className="answer_card_wrapper">
      <div className="answer_card">
        <div className="answer_header">
          <FaUser size={20} className="answer_user_icon" />
          <span className="answer_author">{answer.author.username}</span>
        </div>
        
     <pre 
  className={`answer_body ${expanded ? "expanded" : "collapsed"}`}
  onClick={() => setExpanded(!expanded)}
>
  {answer.answer}
</pre>
        
        <div className="answer_footer">
          <button className="answer_like" onClick={handleLike}>
            {isLike ? <AiFillLike/> : <AiOutlineLike/>}
            <span className="like_count">{answer.like.length}</span>
          </button>  
          <span className="answer_date">
            {(new Date(answer.createAt)).toLocaleString()}
          </span>  
        </div>
      </div>
    </div>
  )
}

export default AnswerComponent
