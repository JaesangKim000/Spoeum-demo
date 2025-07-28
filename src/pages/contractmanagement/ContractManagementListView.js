import React, { useState, useEffect } from 'react'
import { useAuthStatus } from '../../utils'
import axios from 'axios'
import { Link } from 'react-router-dom'

const API_BASE_URL = process.env.REACT_APP_API_ENDPOINT
const token = JSON.parse(localStorage.getItem('token'))

const truncateText = (text, maxLength) => {
	if (text === null || text === undefined) {
		return ''
	}
	const str = String(text)
	if (str.length > maxLength) {
		return str.substring(0, maxLength) + '...'
	}
	return str
}

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}.${mm}.${dd}`;
};

export const ContractManagementListView = ({ ...props }) => {
  const [auth, onChangeAuthStatus] = useAuthStatus()
  const [subSelectedTab, setSubSelectedTab] = useState('all')
  const [contracts, setContracts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [currentPage, setCurrentPage] = useState(1);
  const [startPage, setStartPage] = useState(1);
  const itemsPerPage = 5;
  const maxPagesToShow = 5;

  const handleSubSelectedTab = (selectedTab) => {
    setSubSelectedTab(selectedTab)
    setCurrentPage(1);
    setStartPage(1);
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  
  const handleNextChapter = () => {
    const newStartPage = startPage + maxPagesToShow;
    setCurrentPage(newStartPage);
    setStartPage(newStartPage);
  };

  const handlePrevChapter = () => {
    const newStartPage = startPage - maxPagesToShow;
    setCurrentPage(newStartPage);
    setStartPage(newStartPage);
  };

  const saveContractIdToSessionStorage = (ContractId) => {
    sessionStorage.setItem('ContractManagementContractId', ContractId)
  }

  useEffect(() => {
    const fetchContractsAndTours = async () => {
      if (!auth.user?.id) {
        setLoading(false)
        setContracts([])
        return
      }

      setLoading(true)
      setError(null)

      try {
        const contractResponse = await axios.get(
          `${API_BASE_URL}/contract/list`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            },
          }
        )
        let contractData = contractResponse.data
        console.log(contractData)
        if(subSelectedTab === 'wait') {
          contractData = contractData.filter(item => item.contract_status === 'PRE');
        } else if (subSelectedTab == 'complete') {
          contractData = contractData.filter(item => item.contract_status === 'ACCEPTED');
        } else if (subSelectedTab == 'refuse') {
          contractData = contractData.filter(item => item.contract_status === 'REJECTED');
        } else if (subSelectedTab == 'earlyTermination') {
          contractData = contractData.filter(item => item.contract_status === 'CANCEL');
        }

        console.log(contractData)

        setContracts(contractData)
      } catch (err) {
        console.error("Failed to fetch contracts:", err)
        setError("계약 정보를 불러오는 데 실패했습니다.")
      } finally {
        setLoading(false)
      }
    }

    fetchContractsAndTours()
  }, [auth.user?.id, subSelectedTab])

  const indexOfLastContract = currentPage * itemsPerPage;
  const indexOfFirstContract = indexOfLastContract - itemsPerPage;
  const currentContracts = contracts.slice(indexOfFirstContract, indexOfLastContract);

  const totalPages = Math.ceil(contracts.length / itemsPerPage);

  const renderPagination = () => {
    if (contracts.length <= itemsPerPage) {
      return null;
    }

    const pageNumbers = [];
    const endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="pagination">
        {startPage !== 1 && (
          <button
            onClick={handlePrevChapter}
            disabled={startPage === 1}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="rotate(180 5 5)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M5.74686 4.69064C5.91771 4.8615 5.91771 5.1385 5.74686 5.30936L1.37186 9.68436C1.20101 9.85521 0.923995 9.85521 0.753141 9.68436C0.582286 9.5135 0.582286 9.2365 0.753141 9.753141L4.81878 5L0.753141 0.934359C0.582287 0.763505 0.582287 0.486495 0.753141 0.315641C0.923996 0.144786 1.20101 0.144786 1.37186 0.315641L5.74686 4.69064Z" fill="#A0A0A0"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M9.24686 4.69064C9.41771 4.8615 9.41771 5.1385 9.24686 5.30936L4.87186 9.68436C4.70101 9.85521 4.424 9.85521 4.25314 9.68436C4.08229 9.5135 4.08229 9.2365 4.25314 9.06564L8.31878 5L4.25314 0.934359C4.08229 0.763505 4.08229 0.486495 4.25314 0.315641C4.424 0.144787 4.70101 0.144787 4.87186 0.315641L9.24686 4.69064Z" fill="#A0A0A0"/>
              </g>
            </svg>
          </button>
        )}
        {pageNumbers.map(number => (
          <button
            key={number}
            onClick={() => handlePageChange(number)}
            className={currentPage === number ? 'active' : ''}
          >
            {number}
          </button>
        ))}
        {endPage !== totalPages && (
          <button
            onClick={handleNextChapter}
            disabled={endPage === totalPages}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.74686 4.69064C5.91771 4.8615 5.91771 5.1385 5.74686 5.30936L1.37186 9.68436C1.20101 9.85521 0.923995 9.85521 0.753141 9.68436C0.582286 9.5135 0.582286 9.2365 0.753141 9.06564L4.81878 5L0.753141 0.934359C0.582287 0.763505 0.582287 0.486495 0.753141 0.315641C0.923996 0.144786 1.20101 0.144786 1.37186 0.315641L5.74686 4.69064Z" fill="#A0A0A0"/>
            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.24686 4.69064C9.41771 4.8615 9.41771 5.1385 9.24686 5.30936L4.87186 9.68436C4.70101 9.85521 4.424 9.85521 4.25314 9.68436C4.08229 9.5135 4.08229 9.2365 4.25314 9.06564L8.31878 5L4.25314 0.934359C4.08229 0.763505 4.08229 0.486495 4.25314 0.315641C4.424 0.144787 4.70101 0.144787 4.87186 0.315641L9.24686 4.69064Z" fill="#A0A0A0"/>
            </svg>
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="contract_management_list_container">
      <div className="title">
        <div className="big_title">
          계약관리
        </div>
        <div className="small_title">
          계약 정보 및 정산 현황을 확인해보세요
        </div>
      </div>
      <div className="select_type">
        <div
          className={
            `all ${subSelectedTab === 'all' ? 'active' : ''}`
          }
          onClick={() => handleSubSelectedTab('all')}
        >
          전체
        </div>
        <div
          className={
            `wait ${subSelectedTab === 'wait' ? 'active' : ''}`
          }
          onClick={() => handleSubSelectedTab('wait')}
        >
          계약대기
        </div>
        <div
          className={
            `complete ${subSelectedTab === 'complete' ? 'active' : ''}`
          }
          onClick={() => handleSubSelectedTab('complete')}
        >
          계약완료
        </div>
        <div
          className={
            `refuse ${subSelectedTab === 'refuse' ? 'active' : ''}`
          }
          onClick={() => handleSubSelectedTab('refuse')}
        >
          계약거절
        </div>
        <div
          className={
            `earlyTermination ${subSelectedTab === 'earlyTermination' ? 'active' : ''}`
          }
          onClick={() => handleSubSelectedTab('earlyTermination')}
        >
          중도해지
        </div>
      </div>
      <div className="contract_item_outer_container">
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && currentContracts.length === 0 && !error && (
          <div className='no_information_container'>표시할 계약 정보가 없습니다.</div>
        )}
        {!loading && currentContracts.length > 0 && (
          <div className='contract_item_container'>
            {currentContracts.map(contract => {
              const tourDates = contract.contractTours;
              let startDate = null;
              let endDate = null;

              if (tourDates && tourDates.length > 0) {
                const startDates = tourDates.map(tour => new Date(tour.tour.started_at));
                const endDates = tourDates.map(tour => new Date(tour.tour.ended_at));

                startDate = new Date(Math.min(...startDates));
                endDate = new Date(Math.max(...endDates));
              }

              return (
                <Link
                to={'/test/ContractManagementDetailView'}
                onClick={() => saveContractIdToSessionStorage(contract.id)}
                >
                  <div key={contract.id} className={`contract_item ${contract.contract_status === 'REJECTED' ? 'contract_rejected' : ''}`}>
                    <div className='contract_item_header'>
                      <div>{contract.user.name}</div>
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
                        <div>{contract.contract_status !== 'REJECTED' ? '계약체결' : '계약거절'}</div>
                        {contract.contract_status === 'PRE'
                          ? <div>-</div>
                          : <div>{formatDate(contract.created_at)} {(new Date(contract.created_at)).getHours()}:{(new Date(contract.created_at)).getMinutes()}</div>
                        }
                      </div>
                      <div className='contract_item_body_element'>
                        <div>계약유형</div>
                        {contract.domesticContract !== null && contract.overseasContract !== null && (
                          <div className='contract_region_and_type'>
                            <div>국내</div>
                            <div>해외</div>
                            {contract.contract_type === 'single' && (
                              <div>단일계약({contract.contractTours.length}건)</div>
                            )}
                            {contract.contract_type === 'long_term' && (
                              <div>장기계약({contract.contractTours.length}건)</div>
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
                              <div>단일계약({contract.contractTours.length}건)</div>
                            )}
                            {contract.contract_type === 'long_term' && (
                              <div>장기계약({contract.contractTours.length}건)</div>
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
                              <div>단일계약({contract.contractTours.length}건)</div>
                            )}
                            {contract.contract_type === 'long_term' && (
                              <div>장기계약({contract.contractTours.length}건)</div>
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
                        {contract.termContract !== null && contract.termContract.isOverseasIncluded === true && (
                          <div className='contract_region_and_type'>
                            <div>해외포함</div>
                            {contract.contract_type === 'single' && (
                              <div>단일계약({contract.contractTours.length}건)</div>
                            )}
                            {contract.contract_type === 'long_term' && (
                              <div>장기계약({contract.contractTours.length}건)</div>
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
                        {contract.termContract !== null && contract.termContract.isOverseasIncluded !== true && (
                          <div className='contract_region_and_type'>
                            <div>해외미포함</div>
                            {contract.contract_type === 'single' && (
                              <div>단일계약({contract.contractTours.length}건)</div>
                            )}
                            {contract.contract_type === 'long_term' && (
                              <div>장기계약({contract.contractTours.length}건)</div>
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
                        {contract.contractTours.length === 0
                        ? <div>대회미정</div> 
                        : contract.contractTours.length === 1 ? <div>{truncateText(contract.contractTours[0].tour.name, 25)}</div> : <div>{truncateText(contract.contractTours[0].tour.name, 25)} 외 {contract.contractTours.length - 1}건</div>
                        }
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
      {renderPagination()}
    </div>
  )
}