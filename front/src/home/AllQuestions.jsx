import InfiniteScroll from "react-infinite-scroll-component";
import { useEffect, useState } from "react";
import { get_all_question, serach_question, reloadAll } from "../redux/slices/questionSlice";
import { useDispatch, useSelector } from "react-redux";
import Question_component from "../components/Question_component";
import Loader from "../components/Loader";
import { FaSearch } from "react-icons/fa";
import "./AllQuestion.css"
function AllQuestions() {
  const [curentPage, setCurentPage] = useState(1);
  const dispatch = useDispatch();
  const { allQuestionsData, isMoreData } = useSelector(state => state.Question);
  const [search, setSearch] = useState("");
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    dispatch(reloadAll());
    dispatch(get_all_question({ page: 1, limit: 5 }));
  }, [dispatch]);

  const fetchMoreQuestion = () => {
    setTimeout(() => {
      const nextPage = curentPage + 1;
      dispatch(get_all_question({ page: nextPage, limit: 5 }));
      setCurentPage(nextPage);
    }, 2000);
  };

  const handleSearch = () => {
    if (search) {
      setCurentPage(1);
      dispatch(reloadAll());
      dispatch(serach_question({ search: search }));
      setSearchError("");
    } else {
      setSearchError("Enter something before search");
    }
  };

  return (
    <div className="allQuestionsWrapper">
      <div className="searchBarContainer">
        <input
          type="text"
          className="searchInput"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="searchButton" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>

      {searchError && <div className="searchError">{searchError}</div>}

      <div className="all_question_container">
        <InfiniteScroll
          dataLength={allQuestionsData.length}
          next={fetchMoreQuestion}
          hasMore={isMoreData}
          loader={
            <div className="loaderContainer">
              <Loader size={20} />
            </div>
          }
          endMessage={
            <p className="endMessage">
              {allQuestionsData.length === 0 ? (
                <span>No data found</span>
              ) : (
                <span>Your all Results 🎉</span>
              )}
            </p>
          }
        >
          {allQuestionsData.map((question, i) => (
            <div key={i} className="questionCard">
              <Question_component question={question} />
            </div>
          ))}
        </InfiniteScroll>
      </div>
    </div>
  );
}

export default AllQuestions;
