import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {useDispatch,useSelector} from "react-redux"
import { get_all_answer } from '../redux/slices/answerSlice.js';
import AnswerComponent from '../components/AnswerComponent.jsx';
import { useNavigate } from 'react-router-dom';
import { MdQuestionAnswer } from 'react-icons/md';
import { FaQuestionCircle } from 'react-icons/fa';
import Loader from '../components/Loader.jsx';
import "./AllAnswer.css"
function AllAnswer() {
  const {question_id,question}=useParams();
  const {is_answer_loding,allAnswersData}=useSelector(state=>state.Answer);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  useEffect(()=>{
    dispatch(get_all_answer({question_id}))
  },[])

  return (
    <div className="allanswer_container">
      
      <div className="allanswer_questionBox">
        <p className="allanswer_question">
          <FaQuestionCircle className="allanswer_icon"/> {question}
        </p>
        <button
          className="allanswer_responseBtn"
          onClick={()=>navigate(`/home/add_answer/${question_id}/${question}`)}
        >
          <MdQuestionAnswer className="allanswer_icon"/> Make a Response
        </button>
      </div>

      <div className="allanswer_answerList">
        {
          is_answer_loding 
          ? <div className="allanswer_loader"><Loader size={20}/></div>
          : allAnswersData.map((answer)=>
              <AnswerComponent answer={answer} key={answer._id}/>
            )
        }
      </div>

      <div className="allanswer_emptyBox">
        {
          !is_answer_loding && allAnswersData.length==0 && 
          <p className="allanswer_empty">No answer found, add your own ✍️</p>
        }
      </div>
    </div>
  )
}

export default AllAnswer
