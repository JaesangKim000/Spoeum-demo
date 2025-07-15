import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuthStatus } from '../../utils'; // 경로는 당신의 프로젝트에 맞게 확인하세요.

// 백엔드 API의 기본 URL을 설정합니다. NestJS 앱의 포트와 주소에 맞게 조정하세요.
// process.env.REACT_APP_API_ENDPOINT와 동일하다면 이 부분을 맞춰주시면 됩니다.
const API_BASE_URL = process.env.REACT_APP_API_ENDPOINT;

// 텍스트 자르기 헬퍼 함수
const truncateText = (text, maxLength) => {
    if (text === null || text === undefined) {
        return '';
    }
    const str = String(text); // 숫자가 들어올 수도 있으므로 문자열로 변환
    if (str.length > maxLength) {
        return str.substring(0, maxLength) + '...';
    }
    return str;
};

// 오늘 날짜를 YYYY-MM-DD 형식으로 가져오는 헬퍼 함수
const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const SuggestManagementDefaultView = ({ ...props }) => {
    const [auth, onChangeAuthStatus] = useAuthStatus();
    const [contracts, setContracts] = useState([]);
    const [selectedTab, setSelectedTab] = useState('received');
    const [subSelectedTab, setSubSelectedTab] = useState('all');
    const [loading, setLoading] = useState(true); // 전체 데이터 로딩 상태
    const [error, setError] = useState(null);

    // 페이지네이션 관련 상태
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);
    const [pageGroupSize] = useState(5);
    const [currentPageGroupStart, setCurrentPageGroupStart] = useState(1);

    // 각 서브 탭별 항목 개수 상태
    const [receivedAllCount, setReceivedAllCount] = useState(0);
    const [receivedPendingCount, setReceivedPendingCount] = useState(0);
    const [receivedNegotiatingCount, setReceivedNegotiatingCount] = useState(0);
    const [receivedLikedCount, setReceivedLikedCount] = useState(0);

    const [sentAllCount, setSentAllCount] = useState(0);
    const [sentPendingCount, setSentPendingCount] = useState(0);
    const [sentNegotiatingCount, setSentNegotiatingCount] = useState(0);
    const [sentLikedCount, setSentLikedCount] = useState(0);

    // ==========================================================
    // 관심 목록 상태 관리 (localStorage 제거, 서버 연동)
    // 초기에는 빈 Set으로 시작하고, 서버에서 데이터를 불러와 업데이트할 것입니다.
    // ==========================================================
    const [likedContractIds, setLikedContractIds] = useState(new Set());

    // ==========================================================
    // 1. 컴포넌트 마운트 시 또는 사용자 변경 시 서버에서 관심 목록 불러오기 (GET 요청)
    // ==========================================================
    useEffect(() => {
        const fetchLikedContractsFromServer = async () => {
            if (!auth?.user?.id) {
                setLikedContractIds(new Set()); // 사용자 ID 없으면 관심 목록 초기화
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}/users/${auth.user.id}/liked-contracts`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        // 백엔드 API에 인증 토큰이 필요하다면 여기에 추가
                        // 'Authorization': `Bearer ${auth.user.token}`,
                    },
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Failed to fetch liked contracts from server.');
                }

                const data = await response.json();
                if (Array.isArray(data.likedContractIds)) {
                    setLikedContractIds(new Set(data.likedContractIds));
                } else {
                    console.warn('Server response for liked contracts was not an array:', data);
                    setLikedContractIds(new Set());
                }
            } catch (err) {
                console.error('Error fetching liked contracts:', err);
                setError(err.message || '관심 목록을 불러오는 데 실패했습니다.');
                setLikedContractIds(new Set());
            }
        };

        fetchLikedContractsFromServer();
    }, [auth?.user?.id, API_BASE_URL]);

    // ==========================================================
    // 2. likedContractIds 상태 변경 시 서버에 저장 (PATCH 요청)
    // (디바운싱 적용)
    // ==========================================================
    useEffect(() => {
        if (!auth?.user?.id) {
            return;
        }

        const saveLikedContractsToServer = async () => {
            const likedArray = Array.from(likedContractIds);

            try {
                const response = await fetch(`${API_BASE_URL}/users/${auth.user.id}/liked-contracts`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        // 'Authorization': `Bearer ${auth.user.token}`,
                    },
                    body: JSON.stringify({ likedContractIds: likedArray }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Failed to save liked contracts to server.');
                }

                console.log('Liked contracts successfully saved to server.');
            } catch (err) {
                console.error('Error saving liked contracts:', err);
            }
        };

        const handler = setTimeout(() => {
            saveLikedContractsToServer();
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [likedContractIds, auth?.user?.id, API_BASE_URL]);

    // 날짜 포맷팅 헬퍼 함수
    const formatContractDate = (isoString) => {
        if (!isoString) return '날짜 없음';
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // 기존 fetchContractsAndTours 로직
    // 중요: likedContractIds를 의존성 배열에서 제거하여 불필요한 전체 데이터 재로딩 방지
    useEffect(() => {
        const fetchContractsAndTours = async () => {
            if (!auth.user?.id) {
                setLoading(false);
                setContracts([]);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                // 1. 계약 정보 가져오기
                const contractResponse = await fetch(`${API_BASE_URL}/contract/offer/list/${auth.user.id}`);
                if (!contractResponse.ok) {
                    throw new Error(`계약 정보 HTTP 오류! 상태: ${contractResponse.status}`);
                }
                const contractData = await contractResponse.json();

                // 2. 모든 투어 정보 가져오기
                const tourResponse = await fetch(`${API_BASE_URL}/admin/db-manage/tours`);
                if (!tourResponse.ok) {
                    console.warn(`투어 정보 HTTP 오류! 상태: ${tourResponse.status}. 투어 정보 없이 진행합니다.`);
                }
                const allTours = tourResponse.ok ? await tourResponse.json() : [];

                const tourMap = new Map();
                allTours.forEach(tour => {
                    if (tour.id) {
                        tourMap.set(tour.id, tour);
                    }
                });

                let updatedContracts = contractData.map(item => {
                    let associatedTour = undefined;

                    // 계약의 tour_id가 배열인지 단일 ID인지 확인
                    if (item.contract && item.contract.tour_id) {
                        if (Array.isArray(item.contract.tour_id)) {
                            // 배열인 경우, 시작일이 가장 빠른 투어를 찾습니다.
                            let earliestTour = null;
                            let earliestDate = Infinity; // 가장 빠른 날짜를 찾기 위해 초기값을 무한대로 설정

                            item.contract.tour_id.forEach(tourId => {
                                const tour = tourMap.get(tourId);
                                if (tour && tour.startedAt) {
                                    const tourStartDate = new Date(tour.startedAt).getTime(); // 날짜 문자열을 시간 값으로 변환
                                    if (tourStartDate < earliestDate) {
                                        earliestDate = tourStartDate;
                                        earliestTour = tour;
                                    }
                                }
                            });
                            associatedTour = earliestTour;
                        } else {
                            // 단일 ID인 경우, 해당 투어를 가져옵니다.
                            associatedTour = tourMap.get(item.contract.tour_id);
                        }
                    }

                    return {
                        ...item,
                        tour: associatedTour
                    };
                });

                const todayString = getTodayDateString(); // 이 함수는 'YYYY-MM-DD' 형식의 오늘 날짜를 반환해야 합니다.
                const contractUpdates = [];

                updatedContracts = updatedContracts.map(item => {
                    const contractStatus = item.contract?.contract_status;
                    const tourStartedAt = item.tour?.startedAt;

                    if ((contractStatus === 'PRE' || contractStatus === 'PROCEEDING') && tourStartedAt && tourStartedAt < todayString) {
                        contractUpdates.push({
                            contractId: item.contract.id,
                            newStatus: 'REFUSE'
                        });
                        return {
                            ...item,
                            contract: {
                                ...item.contract,
                                contract_status: 'REFUSE'
                            }
                        };
                    }
                    return item;
                });

                if (contractUpdates.length > 0) {
                    console.log("Updating contract statuses on server:", contractUpdates);
                    const updatePromises = contractUpdates.map(update =>
                        fetch(`${API_BASE_URL}/contract/contract/update/${update.contractId}/${update.newStatus}`, {
                            method: 'PATCH',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                        }).then(response => {
                            if (!response.ok) {
                                console.error(`Failed to update contract ${update.contractId} to ${update.newStatus}: ${response.statusText}`);
                                return Promise.reject(new Error(`Failed to update contract ${update.contractId}`));
                            }
                            return response.json();
                        }).catch(err => {
                            console.error("Error during contract update API call:", err);
                            return Promise.reject(err);
                        })
                    );
                    await Promise.allSettled(updatePromises);
                    console.log("Contract status updates attempted.");
                }

                setContracts(updatedContracts);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (auth.user?.id) {
            fetchContractsAndTours();
        } else {
            // auth.user?.id가 없을 때도 로딩 상태를 설정합니다.
            setLoading(true);
            setError(null);
        }
    }, [auth.user, API_BASE_URL]);

    // 카운트 계산 로직을 별도의 useEffect 또는 useCallback으로 분리 (선택 사항이지만 명확성을 위해)
    // contracts 또는 likedContractIds가 변경될 때마다 카운트를 재계산합니다.
    useEffect(() => {
        if (!auth.user?.id || !contracts) {
            return;
        }

        const receivedFiltered = contracts.filter(item =>
            item.contract && item.contract.target_user_id === auth.user.id &&
            (item.contract.contract_status !== 'REFUSE' && item.contract.contract_status !== 'CANCEL')
        );
        setReceivedAllCount(receivedFiltered.length);
        setReceivedPendingCount(receivedFiltered.filter(item => item.contract.contract_status === 'PRE').length);
        setReceivedNegotiatingCount(receivedFiltered.filter(item => item.contract.contract_status === 'PROCEEDING').length);
        setReceivedLikedCount(receivedFiltered.filter(item => likedContractIds.has(item.contract.id)).length);

        const sentFiltered = contracts.filter(item =>
            item.contract && item.contract.user_id === auth.user.id &&
            (item.contract.contract_status !== 'REFUSE' && item.contract.contract_status !== 'CANCEL')
        );
        setSentAllCount(sentFiltered.length);
        setSentPendingCount(sentFiltered.filter(item => item.contract.contract_status === 'PRE').length);
        setSentNegotiatingCount(sentFiltered.filter(item => item.contract.contract_status === 'PROCEEDING').length);
        setSentLikedCount(sentFiltered.filter(item => likedContractIds.has(item.contract.id)).length);

    }, [contracts, likedContractIds, auth.user]); // contracts, likedContractIds, auth.user에 따라 카운트 재계산

    // 메인 탭 변경 핸들러 (이전과 동일)
    const handleTabChange = (tab) => {
        setSelectedTab(tab);
        setSubSelectedTab('all');
        setCurrentPage(1);
        setCurrentPageGroupStart(1);
    };

    // 서브 탭 변경 핸들러 (이전과 동일)
    const handleSubTabChange = (subTab) => {
        setSubSelectedTab(subTab);
        setCurrentPage(1);
        setCurrentPageGroupStart(1);
    };

    // SVG 클릭 핸들러 (로컬 상태만 업데이트, 서버 저장은 별도의 useEffect가 처리)
    // 이 함수는 'likedContractIds'를 직접 업데이트하며, 이 변경은 filteredContracts에 영향을 줍니다.
    const handleSvgClick = useCallback((contractId) => {
        setLikedContractIds(prevIds => {
            const newIds = new Set(prevIds);
            if (newIds.has(contractId)) {
                newIds.delete(contractId);
            } else {
                newIds.add(contractId);
            }
            return newIds;
        });
    }, []); // 의존성 배열 비워두어 한 번만 생성

    // 필터링 로직 (이전과 동일)
    const filteredContracts = useMemo(() => {
        return contracts.filter(item => {
            if (!auth.user || !auth.user.id || !item.contract) {
                console.warn("Item missing 'contract' object or auth info:", item);
                return false;
            }

            const isRefusedOrCancelled = (item.contract.contract_status === 'REFUSE' || item.contract.contract_status === 'CANCEL');

            if (selectedTab === 'received') {
                const isReceived = item.contract.target_user_id === auth.user.id;
                const isActiveStatus = !isRefusedOrCancelled;

                if (!isReceived || !isActiveStatus) return false;

                if (subSelectedTab === 'all') {
                    return true;
                } else if (subSelectedTab === 'pending') {
                    return item.contract.contract_status === 'PRE';
                } else if (subSelectedTab === 'negotiating') {
                    return item.contract.contract_status === 'PROCEEDING';
                } else if (subSelectedTab === 'liked') {
                    return likedContractIds.has(item.contract.id);
                }
                return false;
            } else if (selectedTab === 'sent') {
                const isSent = item.contract.user_id === auth.user.id;
                const isActiveStatus = !isRefusedOrCancelled;

                if (!isSent || !isActiveStatus) return false;

                if (subSelectedTab === 'all') {
                    return true;
                } else if (subSelectedTab === 'pending') {
                    return item.contract.contract_status === 'PRE';
                } else if (subSelectedTab === 'negotiating') {
                    return item.contract.contract_status === 'PROCEEDING';
                } else if (subSelectedTab === 'liked') {
                    return likedContractIds.has(item.contract.id);
                }
                return false;
            } else if (selectedTab === 'past') {
                const isRelatedToUser = (item.contract.user_id === auth.user.id || item.contract.target_user_id === auth.user.id);
                const isFinishedStatus = (isRefusedOrCancelled || item.contract.contract_status === 'COMPLETE');
                return isRelatedToUser && isFinishedStatus;
            }
            return false;
        });
    }, [contracts, auth.user, selectedTab, subSelectedTab, likedContractIds]); // 의존성 배열에 모든 관련 상태 포함

    // 페이지네이션 로직 (이전과 동일)
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredContracts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredContracts.length / itemsPerPage);
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        if (pageNumber < currentPageGroupStart || pageNumber >= currentPageGroupStart + pageGroupSize) {
            setCurrentPageGroupStart(Math.floor((pageNumber - 1) / pageGroupSize) * pageGroupSize + 1);
        }
    };
    const goToNextPageGroup = () => {
        const nextGroupStart = currentPageGroupStart + pageGroupSize;
        if (nextGroupStart <= totalPages) {
            setCurrentPageGroupStart(nextGroupStart);
            setCurrentPage(nextGroupStart);
        }
    };
    const goToPrevPageGroup = () => {
        const prevGroupStart = currentPageGroupStart - pageGroupSize;
        if (prevGroupStart >= 1) {
            setCurrentPageGroupStart(prevGroupStart);
            setCurrentPage(prevGroupStart + pageGroupSize -1); // 이전 그룹의 마지막 페이지로 이동
        } else {
            setCurrentPageGroupStart(1);
            setCurrentPage(1);
        }
    };
    const pageNumbers = [];
    const currentGroupEnd = Math.min(currentPageGroupStart + pageGroupSize - 1, totalPages);
    for (let i = currentPageGroupStart; i <= currentGroupEnd; i++) {
        pageNumbers.push(i);
    }

    if (loading) {
        return <div className='suggest-management-default-container'>제안을 불러오는 중입니다...</div>;
    }

    if (error) {
        return <div className='suggest-management-default-container'>오류: {error}</div>;
    }

    return (
        <div className='suggest-management-default-container'>
            <div className='title'>
                제안 관리
            </div>
            <div className='user-select-type'>
                <div
                    className={selectedTab === 'received' ? 'active' : ''}
                    onClick={() => handleTabChange('received')}
                >
                    받은 제안
                </div>
                <div
                    className={selectedTab === 'sent' ? 'active' : ''}
                    onClick={() => handleTabChange('sent')}
                >
                    보낸 제안
                </div>
                <div
                    className={selectedTab === 'past' ? 'active': ''}
                    onClick={() => handleTabChange('past')}
                >
                    지난 내역</div>
            </div>

            <div className='contract-list'>
                {selectedTab === 'received' && (
                    <div className='contract-item-category'>
                        <div
                            className={subSelectedTab === 'all' ? 'active' : ''}
                            onClick={() => handleSubTabChange('all')}
                        >
                            전체 ({receivedAllCount})
                        </div>
                        <div
                            className={subSelectedTab === 'pending' ? 'active' : ''}
                            onClick={() => handleSubTabChange('pending')}
                        >
                            대기중 ({receivedPendingCount})
                        </div>
                        <div
                            className={subSelectedTab === 'negotiating' ? 'active' : ''}
                            onClick={() => handleSubTabChange('negotiating')}
                        >
                            협상중 ({receivedNegotiatingCount})
                        </div>
                        <div
                            className={subSelectedTab === 'liked' ? 'active' : ''}
                            onClick={() => handleSubTabChange('liked')}
                        >
                            관심 ({receivedLikedCount})
                        </div>
                    </div>
                )}

                {selectedTab === 'sent' && (
                    <div className='contract-item-category'>
                        <div
                            className={subSelectedTab === 'all' ? 'active' : ''}
                            onClick={() => handleSubTabChange('all')}
                        >
                            전체 ({sentAllCount})
                        </div>
                        <div
                            className={subSelectedTab === 'pending' ? 'active' : ''}
                            onClick={() => handleSubTabChange('pending')}
                        >
                            대기중 ({sentPendingCount})
                        </div>
                        <div
                            className={subSelectedTab === 'negotiating' ? 'active' : ''}
                            onClick={() => handleSubTabChange('negotiating')}
                        >
                            협상중 ({sentNegotiatingCount})
                        </div>
                        <div
                            className={subSelectedTab === 'liked' ? 'active' : ''}
                            onClick={() => handleSubTabChange('liked')}
                        >
                            관심 ({sentLikedCount})
                        </div>
                    </div>
                )}

                {selectedTab === 'past' && <div className='contract-item-category'></div>}

                {currentItems.length > 0 ? (
                    currentItems.map((item) => (
                        <div key={item.contract.id} className='contract-item'>
                            {/* 'received' 탭 내용 */}
                            {selectedTab === 'received' && (
                                <div>
                                    <div className='contract-item-header'>
                                        <div>{formatContractDate(item.contract.created_at)}</div>
                                        <div className='contract-item-header-back'>
                                            <div>
                                                {item.contract.contract_status === 'PRE' && (
                                                <div>대기 중</div>
                                                )}
                                                {item.contract.contract_status === 'PROCEEDING' && (
                                                <div>협상 중</div>
                                                )}
                                                {item.contract.contract_status === 'REFUSE' && (
                                                <div>거절됨</div>
                                                )}
                                                {item.contract.contract_status === 'CANCEL' && (
                                                <div>취소됨</div>
                                                )}
                                                {item.contract.contract_status === 'ACCEPT' && (
                                                <div>수락됨</div>
                                                )}
                                                {item.contract.contract_status === 'COMPLETE' && (
                                                <div>완료됨</div>
                                                )}
                                            </div>
                                            {selectedTab !== 'past' && (
                                                <div onClick={() => handleSvgClick(item.contract.id)}>
                                                    <svg width="16" height="18" viewBox="0 1 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
                                                        stroke="#A0A0A0"
                                                        fill={likedContractIds.has(item.contract.id) ? '#C5995C' : '#A0A0A0'}
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div>프로필 상세</div>
                                    <div className='contract-item-body'>
                                        <div>
                                            {item.user?.profile_type && (
                                                <img
                                                    src={item.user.profile_type}
                                                    alt={`${item.user.name} 프로필`}
                                                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            )}
                                            {!item.user?.profile_type && (
                                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>
                                                    No Img
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <div>
                                                {item.user?.user_type} / {item.user?.name}
                                            </div>
                                            <div className='tour-information'>
                                                <div>{truncateText(item.tour?.name, 20) || '대회 미정'}</div>
                                                <div>{item.tour?.startedAt || ''}</div>
                                            </div>
                                        </div>
                                        <div>
                                            다음
                                        </div>
                                    </div>
                                    <div className='contract-item-footer'>
                                        <div>{item.contract.contract_type}</div>
                                        {item.contract.weekly_salary !== undefined && item.contract.weekly_salary !== null && item.contract.weekly_salary !== 0 ? (
                                            <>
                                                <div>주급</div>
                                                <div>{item.contract.weekly_salary}</div>
                                            </>
                                        ) : (
                                            <>
                                                <div>일시불제</div>
                                                <div>{item.contract.weekly_salary_f}</div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}
                            {/* 'sent' 탭 내용 */}
                            {selectedTab === 'sent' && (
                                <div>
                                    <div className='contract-item-header'>
                                        <div>{formatContractDate(item.contract.created_at)}</div>
                                        <div className='contract-item-header-back'>
                                            <div>
                                                {item.contract.contract_status === 'PRE' && (
                                                    <div>대기 중</div>
                                                )}
                                                {item.contract.contract_status === 'PROCEEDING' && (
                                                    <div>협상 중</div>
                                                )}
                                                {item.contract.contract_status === 'REFUSE' && (
                                                    <div>거절됨</div>
                                                )}
                                                {item.contract.contract_status === 'CANCEL' && (
                                                    <div>취소됨</div>
                                                )}
                                                {item.contract.contract_status === 'ACCEPT' && (
                                                    <div>수락됨</div>
                                                )}
                                                {item.contract.contract_status === 'COMPLETE' && (
                                                    <div>완료됨</div>
                                                )}
                                            </div>
                                            {selectedTab !== 'past' && (
                                                <div onClick={() => handleSvgClick(item.contract.id)}>
                                                    <svg width="16" height="18" viewBox="0 1 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
                                                        stroke="#A0A0A0"
                                                        fill={likedContractIds.has(item.contract.id) ? '#C5995C' : '#A0A0A0'}
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div>프로필 상세</div>
                                    <div className='contract-item-body'>
                                        <div>
                                            {item.targetUser?.profile_type && (
                                                <img
                                                    src={item.targetUser.profile_type}
                                                    alt={`${item.targetUser.name} 프로필`}
                                                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            )}
                                            {!item.targetUser?.profile_type && (
                                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>
                                                    No img
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <div>
                                                {item.targetUser?.user_type} / {item.targetUser?.name}
                                            </div>
                                            <div className='tour-information'>
                                                <div>{truncateText(item.tour?.name, 20) || '대회 미정'}</div>
                                                <div>{item.tour?.startedAt || ''}</div>
                                            </div>
                                        </div>
                                        <div>
                                            다음
                                        </div>
                                    </div>
                                    <div className='contract-item-footer'>
                                        <div>{item.contract.contract_type}</div>
                                        {item.contract.weekly_salary !== undefined && item.contract.weekly_salary !== null && item.contract.weekly_salary !== 0 ? (
                                            <>
                                                <div>주급</div>
                                                <div>{item.contract.weekly_salary}</div>
                                            </>
                                        ) : (
                                            <>
                                                <div>일시불제</div>
                                                <div>{item.contract.weekly_salary_f}</div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}
                            {/* 'past' 탭 내용 */}
                            {selectedTab === 'past' && (
                                <div>
                                    <div className='contract-item-header'>
                                        <div>{formatContractDate(item.contract.created_at)}</div>
                                        <div className='contract-item-header-back'>
                                            <div>
                                                {item.contract.contract_status === 'REFUSE' && (
                                                <div>거절됨</div>
                                                )}
                                                {item.contract.contract_status === 'CANCEL' && (
                                                <div>취소됨</div>
                                                )}
                                                {item.contract.contract_status === 'COMPLETE' && (
                                                <div>완료됨</div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div>프로필 상세</div>
                                    <div className='contract-item-body'>
                                        <div>
                                            {(selectedTab === 'received' && item.user?.profile_type) && (
                                                <img
                                                    src={item.user.profile_type}
                                                    alt={`${item.user.name} 프로필`}
                                                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            )}
                                            {(selectedTab === 'sent' && item.target_user?.profile_type) && (
                                                <img
                                                    src={item.target_user.profile_type}
                                                    alt={`${item.target_user.name} 프로필`}
                                                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                            )}
                                            {((selectedTab === 'received' && !item.user?.profile_type) || (selectedTab === 'sent' && !item.target_user?.profile_type)) && (
                                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>
                                                    No Img
                                                </div>
                                            )}
                                            {selectedTab === 'past' && (item.contract.target_user_id === auth.user.id ? (item.user?.profile_type ? <img src={item.user.profile_type} alt={`${item.user.name} 프로필`} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} /> : <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>No Img</div>) : (item.target_user?.profile_type ? <img src={item.target_user.profile_type} alt={`${item.target_user.name} 프로필`} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} /> : <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>No Img</div>))}
                                        </div>
                                        <div>
                                            <div>
                                                {selectedTab === 'received' && `${item.user?.user_type} / ${item.user?.name}`}
                                                {selectedTab === 'sent' && `${item.target_user?.user_type} / ${item.target_user?.name}`}
                                                {selectedTab === 'past' && (item.contract.target_user_id === auth.user.id ? `${item.user?.user_type} / ${item.user?.name}` : `${item.target_user?.user_type} / ${item.target_user?.name}`)}
                                            </div>
                                            <div className='tour-information'>
                                                <div>{truncateText(item.tour?.name, 20) || '대회 미정'}</div>
                                                <div>{item.tour?.startedAt || ''}</div>
                                            </div>
                                        </div>
                                        <div>
                                            다음
                                        </div>
                                    </div>
                                    <div className='contract-item-footer'>
                                        <div>{item.contract.contract_type}</div>
                                        {item.contract.weekly_salary !== undefined && item.contract.weekly_salary !== null && item.contract.weekly_salary !== 0 ? (
                                            <>
                                                <div>주급</div>
                                                <div>{item.contract.weekly_salary}</div>
                                            </>
                                        ) : (
                                            <>
                                                <div>일시불제</div>
                                                <div>{item.contract.weekly_salary_f}</div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className='no-contracts-message'>
                        표시할 제안이 없습니다.
                    </div>
                )}
            </div>

            {totalPages > 1 && (
                <div className='pagination'>
                    <button onClick={goToPrevPageGroup} disabled={currentPageGroupStart === 1}>
                        &lt;&lt;
                    </button>
                    {pageNumbers.map(number => (
                        <button
                            key={number}
                            onClick={() => paginate(number)}
                            className={currentPage === number ? 'active' : ''}
                        >
                            {number}
                        </button>
                    ))}
                    <button onClick={goToNextPageGroup} disabled={currentPageGroupStart + pageGroupSize - 1 >= totalPages}>
                        &gt;&gt;
                    </button>
                </div>
            )}
        </div>
    );
};