import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuthStatus } from '../../utils'
import { Link, useNavigate } from 'react-router-dom'
import { TourSectionForContract } from '../../components/TourSectionForContract'

const API_BASE_URL = process.env.REACT_APP_API_ENDPOINT
const token = JSON.parse(localStorage.getItem('token'))

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};


const formatPhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return ''; // 전화번호가 없으면 빈 문자열 반환

  // 숫자만 남기고 나머지 문자 제거
  const cleaned = ('' + phoneNumber).replace(/\D/g, '');

  const len = cleaned.length;
  if (len === 10) { // 010-xxxx-xxxx (구식 01x 포함)
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  } else if (len === 11) { // 010-xxxx-xxxx (최신)
    return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  } else if (len === 8) { // 지역번호 없는 경우 (예: 1588-xxxx)
    return cleaned.replace(/(\d{4})(\d{4})/, '$1-$2');
  }
  // 그 외의 경우 (예: 지역번호 포함, 02-xxxx-xxxx 등)
  else if (cleaned.startsWith('02')) {
      if (len === 9) { // 02-xxx-xxxx
          return cleaned.replace(/(\d{2})(\d{3})(\d{4})/, '$1-$2-$3');
      } else if (len === 10) { // 02-xxxx-xxxx
          return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '$1-$2-$3');
      }
  }
  return cleaned;
};

export const ContractManagementDetailView = ({ ...props }) => {
    const [auth, onChangeAuthStatus] = useAuthStatus();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [contract, setContract] = useState(null); 
    const [playerType, setPlayerType] = useState(null);
    const [areaType, setAreaType] = useState('domestic');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTourSelectionModalOpen, setIsTourSelectionModalOpen] = useState(false);
    const navigate = useNavigate()

    const handleAreaType = (areaType) => {
        setAreaType(areaType)
    }

    const sendPlayerType = async () => {
		try {
			const response = await axios.get(`${API_BASE_URL}/users/player/email`, {
				params: {
					userId: auth.user?.id,
				},
			})
			if (response.data.playerType === 'KLPGA') {
				setPlayerType('KLPGA')
			} else {
				setPlayerType('KPGA')
			}
		} catch (error) {
			console.error('플레이어 타입 가져오기 실패:', error)
			if (error.response) {
				console.error('에러 응답:', error.response.data)
			}
		}
	}

    useEffect(() => {
        const fetchContractDetail = async () => {
            if (!auth.user?.id) {
                setLoading(false);
                setContract(null);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const contractId = sessionStorage.getItem('ContractManagementContractId');

                if (!contractId) {
                    console.warn("ContractManagementContractId not found in sessionStorage.");
                    setError("계약 ID를 찾을 수 없습니다.");
                    setLoading(false);
                    setContract(null);
                    return;
                }

                const contractResponse = await axios.get(
                    `${API_BASE_URL}/contract/${contractId}`,
                );
                const contractData = contractResponse.data;

                console.log(contractData)

                if(contractData.domesticContract === null && contractData.overseasContract !== null) {
                    setAreaType('oversea')
                }

                sendPlayerType(contractData.targetUser.id)

                console.log("Fetched contractData:", contractData);
                setContract(contractData);

            } catch (err) {
                console.error("Failed to fetch contract details:", err);
                setError("계약 정보를 불러오는 데 실패했습니다.");
                setContract(null);
            } finally {
                setLoading(false);
            }
        };

        fetchContractDetail();
    }, [auth.user?.id]);

    useEffect(() => {
        console.log("Contract state updated:", contract);
    }, [contract]);

    if (loading) {
        return <div>로딩 중...</div>;
    }

    if (error) {
        return <div style={{ color: 'red' }}>{error}</div>;
    }

    if (!contract) {
        return <div>계약 정보가 없습니다.</div>;
    }

    const tourDates = contract.contractTours;

    const sortedTourItems = [...contract.contractTours].sort((a, b) => {
        // 2. started_at을 Date 객체로 변환하여 비교합니다.
        const dateA = new Date(a.tour.started_at);
        const dateB = new Date(b.tour.started_at);
        
        // 3. 오름차순으로 정렬합니다 (이른 날짜가 먼저 오도록).
        return dateA.getTime() - dateB.getTime();
    });

    let startDate = null;
    let endDate = null;
    if (sortedTourItems.length > 0) {
        const startDates = sortedTourItems.map(tourItem => new Date(tourItem.tour.started_at));
        const endDates = sortedTourItems.map(tourItem => new Date(tourItem.tour.ended_at));
        startDate = new Date(Math.min(...startDates));
        endDate = new Date(Math.max(...endDates));
    }

    // 모달 열기 함수
    const openModal = () => {
        setIsModalOpen(true);
    };

    const openTourSelectionModal = () => {
        setIsTourSelectionModalOpen(true);
    }

    // 모달 닫기 함수
    const closeModal = () => {
        setIsModalOpen(false);
        setIsTourSelectionModalOpen(false);
    };

    // '계약 해지하기' 버튼 클릭 시 실행될 함수
    const handleConfirmTermination = async () => {
        console.log("계약 해지 요청 시작...");
        try {
            const response = await axios.patch(`${API_BASE_URL}/contract/${contract.id}/${'REJECTED'}`)
            alert("계약 해지 요청이 성공적으로 처리되었습니다!");
            closeModal(); // 모달 닫기
            navigate('/test/ContractManagementListView'); // 계약 목록 페이지로 이동 등
        } catch {
            alert("계약 해지 요청이 실패하였습니다.")
        }
    };

    const handleChangeTourIds = async (tourIds) => {
        try {
            const response = await axios.patch(`${API_BASE_URL}/contract/${contract.id}`,
                null,
                {
                    params: { tourIds: tourIds }
                }
            )

            location.reload()
            alert('대회 지정에 성공했습니다.')
        } catch {
            alert("대회 지정에 실패했습니다.")
        }
    }

    const openCotractPaper = () => {
        let pdfURL = ''
        if(contract.user.user_type === 'tourCaddie') {
            if(contract.contract_type === 'single') {
                pdfURL = 'https://spoeum.s3.ap-northeast-2.amazonaws.com/contract/%5B%EC%B5%9C%EC%A2%85%5D+%EC%9A%A9%EC%97%AD%EC%A0%9C%EA%B3%B5%EA%B3%84%EC%95%BD%EC%84%9C_%ED%88%AC%EC%96%B4%EC%BA%90%EB%94%94(%EB%8B%A8%EA%B8%B0)_%ED%86%B5%ED%95%A9_20250711.pdf'
            } else {
                pdfURL = 'https://spoeum.s3.ap-northeast-2.amazonaws.com/contract/%5B%EC%B5%9C%EC%A2%85%5D+%EC%9A%A9%EC%97%AD%EC%A0%9C%EA%B3%B5%EA%B3%84%EC%95%BD%EC%84%9C_%ED%88%AC%EC%96%B4%EC%BA%90%EB%94%94(%EC%9E%A5%EA%B8%B0%5E%EC%97%B0%EA%B3%84%EC%95%BD)_%ED%86%B5%ED%95%A9_20250711+(1).pdf'
            }
        } else if (contract.user.user_type === 'houseCaddie') {
            pdfURL = 'https://spoeum.s3.ap-northeast-2.amazonaws.com/contract/%EC%B5%9C%EC%A2%85+%EC%9A%A9%EC%97%AD%EC%A0%9C%EA%B3%B5%EA%B3%84%EC%95%BD%EC%84%9C_%ED%95%98%EC%9A%B0%EC%8A%A4%EC%BA%90%EB%94%94_250711.pdf'
        }

        
        window.open(pdfURL, '_blank');
    } 

    const TerminationModal = ({ show, onClose, onConfirm, caddieName, tourList }) => {
        const [agreed, setAgreed] = useState(false);

        if (!show) {
            return null; // show prop이 false면 아무것도 렌더링하지 않음
        }

        // 오늘 날짜를 기준으로 과거인 대회를 필터링하는 로직
        const today = new Date();
        today.setHours(0, 0, 0, 0); // 시간을 0으로 설정하여 날짜만 비교

        const filteredTourList = tourList ? tourList.filter(tourItem => {
            if (!tourItem.tour || !tourItem.tour.started_at) {
                return false; // tour 또는 started_at이 없으면 필터링
            }
            const tourStartDate = new Date(tourItem.tour.started_at);
            tourStartDate.setHours(0, 0, 0, 0); // 시간을 0으로 설정하여 날짜만 비교
            return tourStartDate >= today; // 오늘 날짜보다 같거나 늦은 대회만 포함
        }) : []; // tourList가 null/undefined일 경우 빈 배열 반환

        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                    {contract.termContract !== null 
                    ? <h3 className="modal-header">기간계약 해지 신청</h3>
                    : <h3 className="modal-header">중도해지</h3>
                    }

                    <p className="main-question">
                    '<span className="caddie-name">{caddieName}</span>' 님과의<br />
                    계약을 해지하시겠어요?
                    </p>

                    {contract.termContract !== null 
                    ?
                    <p className="info-text">
                        계약 중도 해지 신청은 되돌릴 수 없으며, 향후 플랫폼 활동에 제한이 걸릴 수 있고, 위약금이 발생할 수 있습니다.
                    </p>
                    :
                    <p className="info-text">
                        계약 중도 해지 신청은 되돌릴 수 없으며, 남은 대회에 대한 계약은 즉시 종료됩니다. 향후 플랫폼 활동에 제한이 걸릴 수 있고, 위약금이 발생할 수 있습니다.
                    </p>
                    }
                    <div className="policy-link">중도 해지 정책 안내</div>
                    
                    {contract.termContract !== null 
                    ? ''
                    : <div className='cancel_tour_title'>해지 가능 대회목록</div>
                    }   

                    {contract.termContract !== null 
                    ?
                    <div>
                        <div className='term_cancel_process_title'>기간계약 해지 프로세스</div>
                        <div className='term_cancel_process_announcement'>
                            <div>
                                <div>해지신청</div>
                            </div>
                            <div>
                                <div>스포이음 심사</div>
                            </div>
                            <div>
                                <div>신청 결과 안내</div>
                            </div>
                        </div>
                        <div className='progress_bar'>
                            <div>
                                <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.666626" width="8" height="8" rx="4" fill="#E4E4E4"/>
                                </svg>
                            </div>
                            <div>
                                <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.666626" width="8" height="8" rx="4" fill="#C9C9C9"/>
                                </svg>
                            </div>
                            <div>
                                <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.666626" width="8" height="8" rx="4" fill="#A0A0A0"/>
                                </svg>
                            </div>
                            <div>
                                <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M5.85355 5.64645C6.04882 5.84171 6.04882 6.15829 5.85355 6.35355L0.853553 11.3536C0.658292 11.5488 0.341709 11.5488 0.146447 11.3536C-0.0488156 11.1583 -0.0488156 10.8417 0.146447 10.6464L4.79289 6L0.146447 1.35355C-0.0488152 1.15829 -0.0488152 0.841709 0.146447 0.646447C0.341709 0.451184 0.658292 0.451184 0.853554 0.646447L5.85355 5.64645Z" fill="#DDDDDD"/>
                                </svg>
                            </div>
                            <div>
                                <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M5.85355 5.64645C6.04882 5.84171 6.04882 6.15829 5.85355 6.35355L0.853553 11.3536C0.658292 11.5488 0.341709 11.5488 0.146447 11.3536C-0.0488156 11.1583 -0.0488156 10.8417 0.146447 10.6464L4.79289 6L0.146447 1.35355C-0.0488152 1.15829 -0.0488152 0.841709 0.146447 0.646447C0.341709 0.451184 0.658292 0.451184 0.853554 0.646447L5.85355 5.64645Z" fill="#A0A0A0"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                    :
                    (filteredTourList && filteredTourList.length > 0 && (
                        <div className="tour_list_container">
                            {filteredTourList.map((tourItem, index) => ( // 필터링된 리스트 맵핑
                                <div key={tourItem.tour?.id || `tour-${index}`}>
                                    {tourItem.tour?.name || '대회명 없음'}<br />
                                    <span className="tour-dates">{formatDate(tourItem.tour?.started_at)} ~ {formatDate(tourItem.tour?.ended_at)}</span>
                                </div>
                            ))}
                        </div>
                    ))
                    }

                    <div className="agree-check">
                    {/* agreed 상태에 따라 custom-checkbox-label에 'is-checked' 클래스를 동적으로 추가 */}
                        <label htmlFor="agreeCheckbox" className={`custom-checkbox-label ${agreed ? 'is-checked' : ''}`}>
                            위 내용을 확인하고 동의합니다. {/* 텍스트를 먼저 배치 */}

                            <input
                            type="checkbox"
                            id="agreeCheckbox"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className="hidden-checkbox" // 이 클래스로 input을 숨깁니다.
                            />

                            {/* SVG 아이콘들을 input 바로 뒤에 배치하여 CSS의 (+) 셀렉터 활용 */}
                            {/* 체크되지 않았을 때의 SVG 아이콘 */}
                            <svg className="checkbox-icon-unchecked" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="9" cy="9" r="9" fill="#ECECEC"/>
                            <path d="M7.5 12.5L4 9L5.5 7.5L7.5 9.5L12.5 4.5L14 6L7.5 12.5Z" fill="white"/>
                            </svg>

                            {/* 체크되었을 때의 SVG 아이콘 */}
                            <svg className="checkbox-icon-checked" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="9" cy="9" r="9" fill="#1B1B1B"/>
                            <path d="M7.5 12.5L4 9L5.5 7.5L7.5 9.5L12.5 4.5L14 6L7.5 12.5Z" fill="white"/>
                            </svg>
                        </label>
                    </div>

                    <div className="button-container">
                    <button
                        className="modal-button primary"
                        onClick={onConfirm}
                        disabled={!agreed}
                    >
                        계약 해지하기
                    </button>
                    <button
                        className="modal-button secondary"
                        onClick={onClose}
                    >
                        닫기
                    </button>
                    </div>
                </div>
            </div>
        );
    };

    const TourSelectionModal = ({ show, onClose, isOverseasIncluded }) => {
        if (!show) {
            return null;
        }

        const [toursCheckedByChild, setToursCheckedByChild] = useState([])
        const [noToursForSelectedGender, setNoToursForSelectedGender] = useState(false)

        const handleSelectedToursFromChild = (selectedIds) => {
		    setToursCheckedByChild(selectedIds)
	    }

        const handleNoToursAvailable = (isNoTours) => {
		    setNoToursForSelectedGender(isNoTours)
	    }

        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                    <div className='modal_select_tour_title'>진행할 대회를 지정해주세요(수정불가)</div>
                    <TourSectionForContract
                    API_ENDPOINT={API_BASE_URL}
				    TourCount={false}
				    selectOnlyOne={false}
				    onSelectedToursChange={handleSelectedToursFromChild}
				    onNoToursAvailable={handleNoToursAvailable}
                    isOverseasIncluded={isOverseasIncluded}
                    ></TourSectionForContract>
                    <div 
                    className={`tour_selection_complete_button ${toursCheckedByChild.length !== 0 ? 'tour_selection_complete_button_active': 'tour_selection_complete_button_disactive'}`}
                    onClick={() => handleChangeTourIds(toursCheckedByChild)}
                    >완료</div>
                    <div
                    className='tour_selection_close_button'
                    onClick={onClose}
                    >닫기</div>
                </div>
            </div>
        );
    };


    return (
        <div className='contract_management_detail_container'>
            <Link
                to={'/test/ContractManagementListView'}
                className='back_button'
            >
                <div>
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M5.43436 0.315641C5.60521 0.486495 5.60521 0.763505 5.43436 0.934359L1.80622 4.5625H11.25C11.4916 4.5625 11.6875 4.75838 11.6875 5C11.6875 5.24162 11.4916 5.4375 11.25 5.4375H1.80622L5.43436 9.06564C5.60521 9.2365 5.60521 9.5135 5.43436 9.68436C5.2635 9.85521 4.9865 9.85521 4.81564 9.68436L0.440641 5.30936C0.269786 5.1385 0.269786 4.8615 0.440641 4.69064L4.81564 0.315641C4.9865 0.144786 5.2635 0.144786 5.43436 0.315641Z" fill="#A0A0A0"/>
                    </svg>
                </div>
                <div>뒤로</div>
            </Link>

            <div className='caddie_total_container'>
                <div className='caddie_information_container'>
                    <div>
                        {contract.user?.profile_type ? (
                            <img
                                src={contract.user.profile_type}
                                alt={`${contract.user.name} 프로필`}
                            />
                        ) : (
                            <div className='no_img'>
                                <img
									src="/images/Onboard-default-image.png"
								/>
                            </div>
                        )}
                    </div>
                    <div>
                        <div>프로필상세</div>
                        <div>캐디 / {contract.user?.name}</div>
                    </div>
                </div>
                <div className='caddie_phone_number'>
                    <div>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M0.75 2.25C0.75 1.42157 1.42157 0.75 2.25 0.75H2.93581C3.366 0.75 3.74099 1.04278 3.84532 1.46012L4.39822 3.67171C4.4897 4.03765 4.35297 4.42277 4.05121 4.64909L3.4044 5.1342C3.33724 5.18457 3.32263 5.25834 3.3415 5.30984C3.90925 6.85974 5.14026 8.09075 6.69016 8.6585C6.74166 8.67737 6.81543 8.66276 6.8658 8.5956L7.35091 7.94879C7.57723 7.64703 7.96235 7.5103 8.32829 7.60178L10.5399 8.15468C10.9572 8.25901 11.25 8.634 11.25 9.06419V9.75C11.25 10.5784 10.5784 11.25 9.75 11.25H8.625C4.27576 11.25 0.75 7.72424 0.75 3.375V2.25Z" fill="#7D7D7D"/>
                        </svg>
                    </div>
                    <div>{formatPhoneNumber(contract.user?.phone)}</div>
                </div>
            </div>

            <div 
            className='contract_document_button'
            onClick={() => openCotractPaper()}
            >계약서 보기</div>

            <div className='contract_item_container'>
                <div className='contract_item'>
                    <div className='contract_item_header'>
                        <div>{contract.user?.name || '이름 없음'}</div>
                        {contract.contract_status === 'PRE' && (
                            <div className='contract_wait'>계약 대기</div>
                        )}
                        {contract.contract_status === 'ACCEPTED' && (
                            <div className='contract_complete'>계약 완료</div>
                        )}
                        {contract.contract_status === 'REJECTED' && (
                            <div className='contract_refuse'>계약 거절</div>
                        )} 
                        {contract.contract_status === 'CANCEL' && (
                            <div className='contract_early_termination'>중도 해지</div>
                        )}
                    </div>
                    <div className='contract_item_body'>
                        <div className='contract_item_body_element'>
                            <div>{contract.contract_status !== 'REFUSE' ? '계약체결' : '계약거절'}</div>
                            {contract.contract_status === 'PRE'
                                ? <div>-</div>
                                : (
                                    <div>
                                        {formatDate(contract.created_at)}
                                        {' '}
                                        {(new Date(contract.created_at)).getHours().toString().padStart(2, '0')}:
                                        {(new Date(contract.created_at)).getMinutes().toString().padStart(2, '0')}
                                    </div>
                                )
                            }
                        </div>
                        <div className='contract_item_body_element'>
                            <div>계약유형</div>
                            {/* 조건부 렌더링 시에도 contract.domesticContract, contract.overseasContract 등에 안전하게 접근 */}
                            {contract.domesticContract !== null && contract.overseasContract !== null && (
                                <div className='contract_region_and_type'>
                                    <div>국내</div>
                                    <div>해외</div>
                                    {contract.contract_type === 'single' && (
                                        <div>단일계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'long_term' && (
                                        <div>장기계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'year_first_half' && (
                                        <div>기간계약(상반기)</div>
                                    )}
                                    {contract.contract_type === 'year_second_half' && (
                                        <div>기간계약(하반기)</div>
                                    )}
                                    {contract.contract_type === 'both' && (
                                        <div>기간계약(상반기/하반기)</div>
                                    )}
                                </div>
                            )}
                            {contract.domesticContract === null && contract.overseasContract !== null && (
                                <div className='contract_region_and_type'>
                                    <div>해외</div>
                                    {contract.contract_type === 'single' && (
                                        <div>단일계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'long_term' && (
                                        <div>장기계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'year_first_half' && (
                                        <div>기간계약(상반기)</div>
                                    )}
                                    {contract.contract_type === 'year_second_half' && (
                                        <div>기간계약(하반기)</div>
                                    )}
                                    {contract.contract_type === 'both' && (
                                        <div>기간계약(상반기/하반기)</div>
                                    )}
                                </div>
                            )}
                            {contract.domesticContract !== null && contract.overseasContract === null && (
                                <div className='contract_region_and_type'>
                                    <div>국내</div>
                                    {contract.contract_type === 'single' && (
                                        <div>단일계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'long_term' && (
                                        <div>장기계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'year_first_half' && (
                                        <div>기간계약(상반기)</div>
                                    )}
                                    {contract.contract_type === 'year_second_half' && (
                                        <div>기간계약(하반기)</div>
                                    )}
                                    {contract.contract_type === 'both' && (
                                        <div>기간계약(상반기/하반기)</div>
                                    )}
                                </div>
                            )}
                            {contract.termContract !== null && contract.termContract?.isOverseasIncluded === true && (
                                <div className='contract_region_and_type'>
                                    <div>해외포함</div>
                                    {contract.contract_type === 'single' && (
                                        <div>단일계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'long_term' && (
                                        <div>장기계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'year_first_half' && (
                                        <div>기간계약(상반기)</div>
                                    )}
                                    {contract.contract_type === 'year_second_half' && (
                                        <div>기간계약(하반기)</div>
                                    )}
                                    {contract.contract_type === 'both' && (
                                        <div>기간계약(상반기/하반기)</div>
                                    )}
                                </div>
                            )}
                            {contract.termContract !== null && contract.termContract?.isOverseasIncluded !== true && (
                                <div className='contract_region_and_type'>
                                    <div>해외미포함</div>
                                    {contract.contract_type === 'single' && (
                                        <div>단일계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'long_term' && (
                                        <div>장기계약({contract.contractTours?.length || 0}건)</div>
                                    )}
                                    {contract.contract_type === 'year_first_half' && (
                                        <div>기간계약(상반기)</div>
                                    )}
                                    {contract.contract_type === 'year_second_half' && (
                                        <div>기간계약(하반기)</div>
                                    )}
                                    {contract.contract_type === 'both' && (
                                        <div>기간계약(상반기/하반기)</div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className='contract_item_body_element'>
                            <div>계약기간</div>
                            {tourDates && tourDates.length > 0 ? (
                                <div>
                                    {formatDate(startDate)} ~ {formatDate(endDate)}
                                </div>
                            ) : (
                                <div>-</div>
                            )}
                        </div>
                        <div className='contract_item_body_element'>
                            <div>계약대회</div>
                            {contract.contractTours?.length === 0
                                ? <div>대회미정</div>
                                : contract.contractTours?.length === 1 ? <div>{truncateText(contract.contractTours[0].tour.name, 25)}</div> : <div>{truncateText(contract.contractTours[0].tour.name, 25)} 외 {contract.contractTours?.length - 1}건</div>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className='detailed_tour_list_container'>
                <div>
                    {sortedTourItems.length !== 0 
                    ?
                    (sortedTourItems.map((tourItem) => (
                        <div key={tourItem.tour.id} className={`detail_tour_status ${tourItem.paymentStatus === 'PAYMENT_COMPLETED' ? 'payment_disabled' : ''}`}>
                            <div>
                                <div>{tourItem.tour.name}</div>
                                <div>{formatDate(tourItem.tour.started_at)} ~ {formatDate(tourItem.tour.ended_at)}</div>
                            </div>
                            {tourItem.paymentStatus === 'BEFORE_TOUR_PERIOD' && (
                                <div className='before_tour'>-</div>
                            )}
                            {tourItem.paymentStatus === 'WAITING_FOR_PAYMENT' && (
                                <div className='waiting_payment'>입금대기</div>
                            )}
                            {tourItem.paymentStatus === 'UNDER_REVIEW' && (
                                <div className='under_review'>검토중</div>
                            )}
                            {tourItem.paymentStatus === 'PAYMENT_COMPLETED' && (
                                <div className='payment_complete'>입금완료</div>
                            )}
                            {tourItem.paymentStatus === 'SETTLEMENT_PENDING' && (
                                <div className='settlement_pending'>정산전</div>
                            )}
                        </div>
                    )))
                    : <div className='detail_tour_status'>
                        {contract.contract_type === 'year_first_half' && (
                            <React.Fragment>
                                <div>
                                    <div>기간계약(상반기)</div>
                                </div>
                                <div>나중에 상태 추가</div>
                            </React.Fragment>
                        )}
                        {contract.contract_type === 'year_second_half' && (
                            <React.Fragment>
                                <div>
                                    <div>기간계약(하반기)</div>
                                </div>
                                <div>나중에 상태 추가</div>
                            </React.Fragment>
                        )}
                        {contract.contract_type === 'both' && (
                            <React.Fragment>
                                <div>
                                    <div>기간계약(상반기/하반기)</div>
                                </div>
                                <div>나중에 상태 추가</div>
                            </React.Fragment>
                        )}
                    </div>}
                </div>
            </div>
            {contract.termContract === null 
            ? 
            <div className='basic_contract_information'>
                <div>기본 계약 정보</div>
                {contract.post_id !== null 
                ? 
                <div className='post_information'>
                    <div>지원한 공고명</div>
                    <div>{contract.job_post.post_subject}</div>
                </div> 
                : 
                <div className='post_information'>
                    <div>지원한 공고명</div>
                    <div>공고 지원이 아닙니다.</div>
                </div>}
                <div className='tour_type_information'>
                    <div>투어 종류</div>
                    <div>{playerType}</div>
                </div>
                <div className='contract_type_information'>
                    <div>계약 종류</div>
                    {contract.contract_type === 'single' && (
                        <div>단일계약</div>
                    )}
                    {contract.contract_type === 'long_term' && (
                        <div>장기계약</div>
                    )}
                    {contract.contract_type === 'year_first_half' && (
                        <div>기간계약(상반기)</div>
                    )}
                    {contract.contract_type === 'year_second_half' && (
                        <div>기간계약(하반기)</div>
                    )}
                    {contract.contract_type === 'both' && (
                        <div>기간계약(상반기/하반기)</div>
                    )}
                </div>
                <div className='contract_duration_information'>
                    <div>계약기간</div>
                    <div>{formatDate(startDate)} ~ {formatDate(endDate)}</div>
                </div>
                <div className='tour_list_selection_button'>
                    <div>대회목록</div>
                    {(
                        <div className='tour_list_outer_container'>
                            {sortedTourItems.map((tourItem, index) => (
                                <div key={tourItem.tour.id}>
                                    <div>({index + 1})</div>
                                    <div>
                                        <div>{tourItem.tour.name}</div>
                                        <div>{formatDate(tourItem.tour.started_at)} ~ {formatDate(tourItem.tour.ended_at)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className='is_overseas_contract_included'>
                    <div>해외 대회 포함 여부</div>
                    {(contract.overseasContract !== null || contract.termContract?.isOverseasIncluded === true) 
                    ?   <div>해외대회 포함</div> 
                    :   <div>해외대회 미포함</div>
                    }
                </div>
            </div>
            :
            <div className='basic_contract_information'>
                <div>기본 계약 정보</div>
                {contract.post_id !== null 
                ? 
                <div className='post_information'>
                    <div>지원한 공고명</div>
                    <div>{contract.job_post.post_subject}</div>
                </div> 
                : 
                <div className='post_information'>
                    <div>지원한 공고명</div>
                    <div>공고 지원이 아닙니다.</div>
                </div>}
                <div className='tour_type_information'>
                    <div>투어 종류</div>
                    <div>{playerType}</div>
                </div>
                <div className='contract_type_information'>
                    <div>계약 종류</div>
                    {contract.contract_type === 'single' && (
                        <div>단일계약</div>
                    )}
                    {contract.contract_type === 'long_term' && (
                        <div>장기계약</div>
                    )}
                    {contract.contract_type === 'year_first_half' && (
                        <div>기간계약(상반기)</div>
                    )}
                    {contract.contract_type === 'year_second_half' && (
                        <div>기간계약(하반기)</div>
                    )}
                    {contract.contract_type === 'both' && (
                        <div>기간계약(상반기/하반기)</div>
                    )}
                </div>
                <div className='contract_duration_information'>
                    <div>계약기간</div>
                    <div>{formatDate(startDate)} ~ {formatDate(endDate)}</div>
                </div>
                <div className='tour_list_selection_button'>
                    <div>대회목록</div>
                    {contract.contractTours.length === 0 ? (
                        <div 
                        className='user_select_tour'
                        onClick={openTourSelectionModal}
                        >대회 지정하기</div>
                    ) : (
                        <div className='tour_list_outer_container'>
                            {sortedTourItems.map((tourItem, index) => (
                                <div key={tourItem.tour.id}>
                                    <div>({index + 1})</div>
                                    <div>
                                        <div>{tourItem.tour.name}</div>
                                        <div>{formatDate(tourItem.tour.started_at)} ~ {formatDate(tourItem.tour.ended_at)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className='is_overseas_contract_included'>
                    <div>해외 대회 포함 여부</div>
                    {(contract.overseasContract !== null || contract.termContract?.isOverseasIncluded === true) 
                    ?   <div>해외대회 포함</div> 
                    :   <div>해외대회 미포함</div>
                    }
                </div>
            </div>
            }
            <div className='detail_contract_information'>
                <div>상세 계약정보</div>
                {contract.domesticContract !== null && contract.overseasContract === null && (
                    <div className='area_select_button'>
                        <div
                        onClick={() => handleAreaType('domestic')}
                        className={areaType == 'domestic' ? 'active' : ''}
                        >국내</div>
                    </div>
                )}
                {contract.domesticContract === null && contract.overseasContract !== null && (
                    <div className='area_select_button'>
                        <div
                        onClick={() => handleAreaType('oversea')}
                        className={areaType === 'oversea' ? 'active' : ''}
                        >해외</div>
                    </div>
                )}
                {contract.domesticContract !== null && contract.overseasContract !== null && (
                    <div className='area_select_button'>
                        <div
                        onClick={() => handleAreaType('domestic')}
                        className={areaType === 'domestic' ? 'active' : ''}
                        >국내</div>
                        <div
                        onClick={() => handleAreaType('oversea')}
                        className={areaType === 'oversea' ? 'active' : ''}
                        >해외</div>
                    </div>
                    
                )}
                {contract.termContract === null 
                ? 
                <div className='detail_contract_information_item_container'>
                    {areaType === 'domestic'
                    ?
                    <React.Fragment>
                        <div className='is_tax_included'>
                            <div>세금포함여부</div>
                            <div>{contract.domesticContract.isSalaryTaxIncluded === true ? '세전' : '세후'}</div>
                        </div>
                        <div className='payroll_cycle'>
                            <div>임금 지급 주기</div>
                            <div>{contract.domesticContract.payrollCycles === 'weekly' ? '주급' : '일시불제'}</div>
                        </div>
                        <div className='cut_through'>
                            <div>컷통과</div>
                            <div>{contract.domesticContract.weeklySalaryCutThrough.toLocaleString()}</div>
                        </div>
                        <div className='cut_fail'>
                            <div>컷탈락</div>
                            <div>{contract.domesticContract.weeklySalaryCutFail.toLocaleString()}</div>
                        </div>
                        <div className='incentive_reward_type'>
                            <div>인센티브 방식</div>
                            <div>{contract.domesticContract.prizeType === 'displayed' ? '세전' : '세후'}</div>
                        </div>
                        <div className='incentive_reward_percentage'>
                            <div>인센티브 금액</div>
                            <div>
                                {contract.domesticContract.incentives.map(incentiveItem => (
                                    <div key={incentiveItem.id}> 
                                        {incentiveItem.endRank === 1 
                                        ? <div>우승 : {incentiveItem.percentage}%</div> 
                                        : <div>{incentiveItem.startRank} ~ {incentiveItem.endRank} : {incentiveItem.percentage}%</div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='is_wearing_sponsor_hat'>
                            <div>스폰서 모자 착용 여부</div>
                            <div>{contract.domesticContract.wearSponsoredHat === true ? '착용' : '미착용'}</div>
                        </div>
                    </React.Fragment>
                    :
                    <React.Fragment>
                        <div className='is_tax_included'>
                            <div>세금포함여부</div>
                            <div>{contract.overseasContract.isSalaryTaxIncluded === true ? '세전' : '세후'}</div>
                        </div>
                        <div className='payroll_cycle'>
                            <div>임금 지급 주기</div>
                            <div>{contract.overseasContract.payrollCycles === 'weekly' ? '주급' : '일시불제'}</div>
                        </div>
                        <div className='cut_through'>
                            <div>컷통과</div>
                            <div>{contract.overseasContract.weeklySalaryCutThrough.toLocaleString()}</div>
                        </div>
                        <div className='cut_fail'>
                            <div>컷탈락</div>
                            <div>{contract.overseasContract.weeklySalaryCutFail.toLocaleString()}</div>
                        </div>
                        <div className='incentive_reward_type'>
                            <div>인센티브 방식</div>
                            <div>{contract.overseasContract.prizeType === 'displayed' ? '세전' : '세후'}</div>
                        </div>
                        <div className='incentive_reward_percentage'>
                            <div>인센티브 금액</div>
                            <div>
                                {contract.overseasContract.incentives.map(incentiveItem => (
                                    <div key={incentiveItem.id}> 
                                        {incentiveItem.endRank === 1 
                                        ? <div>우승 : {incentiveItem.percentage}%</div> 
                                        : <div>{incentiveItem.startRank} ~ {incentiveItem.endRank} : {incentiveItem.percentage}%</div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='overseastour_assist_money'>
                            <div>해외대회지원금</div>
                            <div>{contract.overseasContract.expenseReimbursement}%</div>
                        </div>
                        <div className='is_wearing_sponsor_hat'>
                            <div>스폰서 모자 착용 여부</div>
                            <div>{contract.overseasContract.wearSponsoredHat === true ? '착용' : '미착용'}</div>
                        </div>
                    </React.Fragment>
                    }
                </div>
                :
                <div className='detail_contract_information_item_container'>
                    <React.Fragment>
                        <div className='is_tax_included'>
                            <div>세금포함여부</div>
                            <div>{contract.termContract?.isSalaryTaxIncluded === true ? '세전' : '세후'}</div>
                        </div>
                        <div className='payroll_cycle'>
                            <div>임금 지급 주기</div>
                            <div>{contract.termContract?.payrollCycles === 'weekly' ? '주급' : '일시불제'}</div>
                        </div>
                        <div className='duration_pay_information'>
                            <div>기간급여액</div>
                            <div>{contract.termContract?.salaryAmountForPeriod.toLocaleString()}</div>
                        </div>
                        <div className='incentive_reward_type'>
                            <div>인센티브 방식</div>
                            <div>{contract.termContract?.prizeType === 'displayed' ? '세전' : '세후'}</div>
                        </div>
                        <div className='incentive_reward_percentage'>
                            <div>인센티브 금액</div>
                            <div>
                                {contract.termContract?.incentives.map(incentiveItem => (
                                    <div key={incentiveItem.id}> 
                                        {incentiveItem.endRank === 1 
                                        ? <div>우승 : {incentiveItem.percentage}%</div> 
                                        : <div>{incentiveItem.startRank} ~ {incentiveItem.endRank} : {incentiveItem.percentage}%</div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='overseastour_assist_money'>
                            <div>해외대회지원금</div>
                            <div>{contract.termContract?.expenseReimbursement}%</div>
                        </div>
                        <div className='is_wearing_sponsor_hat'>
                            <div>스폰서 모자 착용 여부</div>
                            <div>{contract.termContract?.wearSponsoredHat === true ? '착용' : '미착용'}</div>
                        </div>
                    </React.Fragment>
                </div>
                }
            </div>
            {/* 중도 해지 버튼 */}
            <div className='cancel_button_container'> {/* 버튼을 감싸는 div */}
                 <div className='cancel_button' onClick={openModal}>중도해지</div>
            </div>

            {/* 모달 컴포넌트 렌더링 */}
            <TerminationModal
                show={isModalOpen}
                onClose={closeModal}
                onConfirm={handleConfirmTermination}
                caddieName={contract.user?.name || '캐디'}
                tourList={sortedTourItems}
            />
            {contract.termContract?.isOverseasIncluded === true 
            ?
            <TourSelectionModal 
            show={isTourSelectionModalOpen} 
            onClose={closeModal}
            isOverseasIncluded={true}
            />
            :
            <TourSelectionModal 
            show={isTourSelectionModalOpen} 
            onClose={closeModal} 
            isOverseasIncluded={false}
            />
            }
        </div>
    );
};