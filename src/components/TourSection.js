import React, { useEffect, useState, useMemo, useRef } from 'react';
import { Calendar } from './Calendar'; // Calendar 컴포넌트가 './Calendar' 경로에 있다고 가정합니다.
import axios from 'axios';

export const TourSection = ({ API_ENDPOINT, TourCount, selectOnlyOne }) => {
  const [tourList, setTourList] = useState([]);
  const [selectedTourIds, setSelectedTourIds] = useState([]);
  const [currentView, setCurrentView] = useState('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDateTours, setSelectedDateTours] = useState([]);
  const [modalDate, setModalDate] = useState('');
  const [showTourCount, setShowTourCount] = useState(TourCount);
  const [selectedTourCount, setSelectedTourCount] = useState('');
  // selectOnlyOne 프롭을 초기값으로 사용하고, 변수명을 명확히 selectedOneTour로 변경
  const [selectedOneTour, setSelectedOneTour] = useState(selectOnlyOne);

  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const tourColorMap = useRef(new Map());

  const colorPalette = useMemo(() => [
    '#007bff', '#28a745', '#dc3545', '#ffc107',
    '#6f42c1', '#fd7e14', '#20c997', '#6c757d',
    '#00FFFF', '#FF00FF', '#ADFF2F', '#FFD700'
  ], []);

  const getTourList = async () => {
    try {
      const response = await axios.get(`${API_ENDPOINT}/admin/db-manage/tours`);
      const result = response.data;

      const updatedTourList = result.map(tour => {
        let color = tourColorMap.current.get(tour.id);
        if (!color) {
          const count = tourColorMap.current.size;
          color = colorPalette[count % colorPalette.length];
          tourColorMap.current.set(tour.id, color);
        }
        return { ...tour, assignedColor: color };
      });

      setTourList(updatedTourList);
      setCurrentView('list');
    } catch (error) {
      console.error("대회 목록을 가져오는 중 오류 발생:", error);
      if (error.response) {
        console.error("Axios 에러 응답:", error.response.data);
        console.error("Axios 에러 상태:", error.response.status);
        console.error("Axios 에러 헤더:", error.response.headers);
      } else if (error.request) {
        console.error("Axios 에러 요청:", error.request);
      } else {
        console.error("Axios 에러 메시지:", error.message);
      }
    }
  };

  // 단일 선택 모드에 따른 체크박스 토글 로직 수정
  const handleCheckboxToggle = (tourId) => {
    if (selectedOneTour) {
      // selectedOneTour가 true일 때는 단 하나의 항목만 선택 가능
      setSelectedTourIds(prev =>
        prev.includes(tourId) ? [] : [tourId] // 이미 선택되어 있으면 선택 해제, 아니면 해당 tourId만 선택
      );
    } else {
      // selectedOneTour가 false일 때는 다중 선택 가능 (기존 로직 유지)
      setSelectedTourIds(prev =>
        prev.includes(tourId)
          ? prev.filter(id => id !== tourId)
          : [...prev, tourId]
      );
    }
  };

  useEffect(() => {
    setSelectedTourCount(selectedTourIds.length);
  }, [selectedTourIds]); // 의존성 배열에 selectedTourIds를 추가

  const handleDateClick = (info) => {
    const clickedDate = info.dateStr;
    setModalDate(clickedDate);

    const matched = tourList.filter(tour =>
      clickedDate >= tour.startedAt && clickedDate <= tour.endedAt
    );
    setSelectedDateTours(matched);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDateTours([]);
    setModalDate('');
  };

  useEffect(() => {
    getTourList();
  }, [API_ENDPOINT]);

  const thisYearTourList = useMemo(() => {
    return tourList.filter(tour => {
      const year = new Date(tour.startedAt).getFullYear();
      return year === currentYear;
    });
  }, [tourList, currentYear]);

  const convertToursToCalendarEvents = (tours) => {
    return tours.map(tour => {
      const end = new Date(tour.endedAt);
      end.setDate(end.getDate() + 1);
      return {
        id: tour.id,
        title: "",
        start: tour.startedAt,
        end: end.toISOString().split('T')[0],
        allDay: true,
        backgroundColor: tour.assignedColor,
        borderColor: tour.assignedColor,
        display: 'background',
        extendedProps: {
          purse: tour.purse,
          venue: tour.venue,
          type: tour.type
        }
      };
    });
  };

  const calendarEvents = useMemo(() => convertToursToCalendarEvents(thisYearTourList), [thisYearTourList]);

  return (
    <div className="tour-list">
      <div className="select-domestic-overseas">
        {showTourCount && ( // TourCount 프롭 대신 showTourCount 상태를 사용
          <div className='tour-select-message'>대회를 선택해 주세요. 총<span className='target-count'>{selectedTourCount}</span>경기</div>
        )}
        {selectedOneTour && (
          <div className='one-tour-select-message'>대회를 선택해 주세요. (<span className='target-one-count'>{selectedTourCount}</span>/1)</div>
        )}
        <div className='domestic-or-overseas'>
          <div className="domestic">국내</div>
          <div className="overseas">해외</div>
        </div>
      </div>

      <div className="view-container">
        <div className="watch-method">
          <div
            className={`view-toggle ${currentView === 'list' ? 'active-view' : ''}`}
            onClick={() => setCurrentView('list')}
          >
            <img src="/images/register-hamburger.svg" alt="icon" className="register-hamburger-icon" />
            <div className="watch-content1">목록으로 보기</div>
          </div>
          <div
            className={`view-toggle ${currentView === 'calendar' ? 'active-view' : ''}`}
            onClick={() => setCurrentView('calendar')}
          >
            <img src="/images/register-calender.svg" alt="icon" className="register-calendar-icon" />
            달력으로 보기
          </div>
        </div>

        {currentView === 'list' ? (
          <div className="tour-list-container">
            {thisYearTourList.length > 0 ? (
              thisYearTourList.map((tour) => {
                const isCheckboxDisabled = selectedOneTour && selectedTourIds.length > 0 && !selectedTourIds.includes(tour.id);

                return (
                  <div
                    key={tour.id}
                    className={`tour-item custom-checkbox-container ${isCheckboxDisabled ? 'disabled-tour-item' : ''}`}
                    onClick={() => !isCheckboxDisabled && handleCheckboxToggle(tour.id)}
                  >
                    <input
                      type="checkbox"
                      id={`tour-${tour.id}`}
                      checked={selectedTourIds.includes(tour.id)}
                      readOnly
                      className="tour-checkbox"
                      disabled={isCheckboxDisabled}
                    />
                    <div className="tour-details">
                      <div className="tour-date-container">
                        <div className="date-bar"></div>
                        <div className="tour-dates">{tour.startedAt} ~ {tour.endedAt}</div>
                      </div>
                      <div className="tour-name">{tour.name}</div>
                      <div className="tour-purse">총상금 {tour.purse.toLocaleString('ko-KR')}원</div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-tours-message">올해 대회 목록이 없거나, 불러오는 중입니다.</div>
            )}
          </div>
        ) : (
          <Calendar
            initialDate={new Date().toISOString().split('T')[0]}
            events={calendarEvents}
            onClickEvent={(info) => console.log('캘린더 이벤트 클릭 (TourSection):', info.event)}
            onClickDate={handleDateClick}
          />
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{modalDate}의 대회</h2>
            {selectedDateTours.length > 0 ? (
              selectedDateTours.map((tour) => {
                const isCheckboxDisabled = selectedOneTour && selectedTourIds.length > 0 && !selectedTourIds.includes(tour.id);

                return (
                  <div
                    key={tour.id}
                    className={`modal-tour-item custom-checkbox-container ${isCheckboxDisabled ? 'disabled-tour-item' : ''}`}
                    onClick={() => !isCheckboxDisabled && handleCheckboxToggle(tour.id)}
                  >
                    <input
                      type="checkbox"
                      id={`modal-tour-${tour.id}`}
                      checked={selectedTourIds.includes(tour.id)}
                      readOnly
                      className="tour-checkbox"
                      disabled={isCheckboxDisabled}
                    />
                    <div className="tour-details">
                      <div className="tour-date-container">
                        <div className="date-bar"></div>
                        <div className="tour-dates">{tour.startedAt} ~ {tour.endedAt}</div>
                      </div>
                      <div className="tour-name">{tour.name}</div>
                      <div className="tour-purse">총상금 {tour.purse.toLocaleString('ko-KR')}원</div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>이 날짜에는 대회가 없습니다.</p>
            )}
            <button onClick={closeModal}>닫기</button>
          </div>
        </div>
      )}
    </div>
  );
};