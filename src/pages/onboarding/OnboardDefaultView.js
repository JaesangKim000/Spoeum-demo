import React, { useEffect, useRef, useState } from 'react';
import { TourSection } from '../../components/TourSection';
import { uploadS3, useAuthStatus } from '../../utils'
import axios from 'axios';
import { Link } from 'react-router-dom';

export const OnboardDefaultView = ({ API_ENDPOINT, ...props }) => {
    const [profileImage, setProfileImage] = useState("/images/Onboard-default-image.png");
    const fileInputRef = useRef(null);
    const [toursCheckedByChild, setToursCheckedByChild] = useState([]);
    const [noToursForSelectedGender, setNoToursForSelectedGender] = useState(false);
    const [auth, onChangeAuthStatus] = useAuthStatus()

    const isNextButtonDisabled = toursCheckedByChild.length === 0 && !noToursForSelectedGender;

    const handleImageChangeClick = () => {
        fileInputRef.current.click();
    };

    const handleNoToursAvailable = (isNoTours) => {
        setNoToursForSelectedGender(isNoTours);
    };

    const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
        // 1. 파일 확장자 유효성 검사 (JPG, PNG만 허용)
        const allowedTypes = ['image/jpeg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            alert("JPG 및 PNG 이미지 형식만 허용됩니다.");
            return;
        }

        // 2. 파일 크기 유효성 검사 (5MB 이하만 허용)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            alert("파일 크기는 5MB 이하여야 합니다.");
            return;
        }

        const userId = auth.user?.id;

        try {
            // S3에 이미지 업로드
            const imageUrl = await uploadS3(userId, 'profile', file);

            if (imageUrl) {
                // 프로필 이미지 상태 업데이트 (UI에 즉시 반영)
                setProfileImage(`${imageUrl}?timestamp=${new Date().getTime()}`);

                // 데이터베이스에 이미지 URL 저장
                const updateProfileResponse = await axios.patch(`${API_ENDPOINT}/users/${userId}`, {
                    profileType: imageUrl // 'profileType' 필드에 이미지 URL 저장
                });

                if (updateProfileResponse.status === 200) {
                    console.log("프로필 이미지가 데이터베이스에 성공적으로 저장되었습니다:", imageUrl);
                } else {
                    console.error("프로필 이미지 URL DB 저장 실패:", updateProfileResponse.data);
                    throw new Error("Failed to save image URL to database.");
                }

            } else {
                console.error("S3 이미지 업로드 실패: imageUrl이 반환되지 않았습니다.");
                throw new Error("Failed to upload image to S3.");
            }
            } catch (error) {
                console.error("이미지 변경 중 오류 발생:", error);
                alert("프로필 이미지 변경 중 오류가 발생했습니다. 다시 시도해주세요.");
            }
        }
    };

    const handleSelectedToursFromChild = (selectedIds) => {
        setToursCheckedByChild(selectedIds);
    };

	useEffect(() => {
		sessionStorage.setItem("OnboardSelectedTourList", JSON.stringify(toursCheckedByChild))
	}, [toursCheckedByChild])

    return (
        <div className='Onboard-default-container'>
            <div className='header'>
                <div className='header-image-container'>
                    <div className='profile-image-container'>
                        <img src={profileImage} alt="프로필 이미지" className='profile-image'/>
                    </div>
                    <div className='change-image-container' onClick={handleImageChangeClick}>
                        <img src="/images/pencil-icon.png" className='change-image'/>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </div>
                <div className='regist-complete-message'>
                    <div>김프로님</div>
                    <div>가입이 완료되었어요!</div>
                </div>
                <div className='contract-announcement'>
                    <div>계약정보를 지금 입력해보세요. 80%의 투어프로들이 </div>
                    <div>평균 3일 이내 실력파 캐디들과 매칭하고 있어요.</div>
                </div>
                <div className='contract-comment'>
                    입력한 조건은 캐디에게 제안 시 참고되며, 언제든지 수정할 수 있어요.
                </div>
            </div>
            <div className='select-bar'></div>
            <div className='tour-check-message'>
                이번년도 출전 예정 대회를 모두 체크해주세요
            </div>
            
            <TourSection
                API_ENDPOINT={API_ENDPOINT}
				TourCount={false}
                selectOnlyOne={false}
                onSelectedToursChange={handleSelectedToursFromChild}
                onNoToursAvailable={handleNoToursAvailable}
            />

            <div className='process-selector'>
                <Link
                    to='/onboarding2'
                    state={{ selectedTourIds: [] }}
                    className={`skip ${noToursForSelectedGender ? 'disabled-skip' : ''}`}
                    onClick={(e) => {
                    if (noToursForSelectedGender) {
                        e.preventDefault();
                    }
                    }}
                >
                    Skip
                </Link>
                <Link 
                to='/onboarding2' 
                className={`next ${isNextButtonDisabled ? 'disabled-next' : ''}`}
                onClick={(e) => {
                        if (isNextButtonDisabled) {
                            e.preventDefault();
                        }
                    }}
                >
                    다음
                </Link>
            </div>
        </div>
    );
}