import React, { useState } from 'react'; // useEffect, useMemo는 이제 TourSection에서 사용
import { TourSection } from '../../components/TourSection'; // TourSection 컴포넌트 경로 확인

export const OnboardDefaultView = ({ API_ENDPOINT, ...props }) => {
    // profileImage 상태만 OnboardDefaultView에 남습니다.
    const [profileImage, setProfileImage] = useState("/images/Onboard-default-image.png");

    return (
        <div className='Onboard-default-container'>
            <div className='header'>
                <div className='header-image-container'>
                    <div className='profile-image-container'>
                        <img src={profileImage} alt="프로필 이미지" className='profile-image'/>
                    </div>
                    <div className='change-image-container'>
                        <img src="/images/pencil-icon.png" className='change-image'/>
                    </div>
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
                selectOnlyOne={true}
            />

            <div className='process-selector'>
                <div>
                    Skip
                </div>
                <div>
                    다음
                </div>
            </div>
        </div>
    );
}