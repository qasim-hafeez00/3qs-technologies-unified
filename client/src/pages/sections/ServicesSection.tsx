import { Link } from "wouter";

// Services section component
export const ServicesSection = (): JSX.Element => {
  return (
    <section
      className="w-full py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
      style={{
        background: 'radial-gradient(50% 46.62% at 50% 50%, rgba(181, 206, 255, 0.31) 0%, rgba(255, 255, 255, 0.50) 100%)'
      }}
    >
      {/* Desktop Heading */}
      <div className="hidden lg:block text-center w-full max-w-[476px] mx-auto mb-16">
        <h2
          className="font-bold text-[40px] leading-[1.2]"
        >
          <span style={{ color: '#0A2540' }}>Our Services</span>
          <span style={{ color: '#000000' }}>, </span>
          <span style={{ color: '#0848C8' }}>Your Growth</span>
        </h2>
      </div>

      {/* Desktop Service Cards */}
      <div className="hidden lg:block w-full max-w-[1273px] mx-auto">
        <div className="bg-white rounded-[20px] shadow-[0px_4px_20.6px_0px_rgba(0,0,0,0.09)] p-8">
          <div className="flex flex-row items-stretch h-[375px] w-full">
            {/* Software Development Card */}
            <div className="flex-1 flex flex-col items-start text-left w-full h-full relative pr-8 justify-between">
              {/* Top Content */}
              <div className="flex flex-col items-start mt-6">
                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center mb-8">
                  <svg width="66" height="66" viewBox="0 0 66 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <mask id="mask0_227_1320" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="66" height="66">
                      <path d="M0 0H66V66H0V0Z" fill="white" />
                    </mask>
                    <g mask="url(#mask0_227_1320)">
                      <path d="M26.3592 46.4355L35.4677 19.4889C35.5005 19.3919 35.5653 19.3089 35.6515 19.2536C35.7377 19.1984 35.8402 19.174 35.942 19.1847L39.719 19.5714C39.7863 19.5781 39.8513 19.5997 39.909 19.6349C39.9668 19.67 40.016 19.7177 40.0529 19.7744C40.0898 19.831 40.1134 19.8953 40.1221 19.9624C40.1308 20.0294 40.1243 20.0976 40.1031 20.1618L31.2086 46.7371C31.1788 46.8271 31.1214 46.9054 31.0446 46.961C30.9678 47.0165 30.8754 47.0464 30.7806 47.0465L26.7846 47.031C26.7131 47.0308 26.6427 47.0134 26.5793 46.9805C26.4836 46.931 26.4087 46.8487 26.3683 46.7488C26.3279 46.6488 26.3247 46.5377 26.3592 46.4355Z" fill="black" stroke="white" strokeWidth="0.8" />
                      <path d="M15.1421 33.8814C14.8396 34 14.8414 34.1143 15.1473 34.2243C18.2703 35.3535 21.2815 36.4131 24.181 37.4031C24.2482 37.4267 24.3067 37.4701 24.3486 37.5277C24.3905 37.5852 24.4139 37.6542 24.4157 37.7254C24.441 39.0944 24.4057 40.4639 24.3099 41.8298C24.3002 41.9665 24.2707 42.1011 24.2223 42.2294C24.1604 42.3892 24.0504 42.4365 23.8923 42.3712L9.15315 36.2533C9.12026 36.2391 9.0925 36.2152 9.07361 36.1848C9.05471 36.1544 9.04558 36.1189 9.04745 36.0831L9.23823 32.0793C9.24055 32.0305 9.25652 31.9834 9.28433 31.9433C9.31213 31.9032 9.35065 31.8717 9.3955 31.8524L23.8072 25.6752C23.8433 25.6594 23.8825 25.6516 23.9219 25.6524C23.9613 25.6532 24.0001 25.6624 24.0356 25.6796C24.0717 25.6967 24.1038 25.7212 24.1297 25.7516C24.1557 25.7819 24.1749 25.8174 24.1862 25.8557C24.2635 26.1187 24.3117 26.3765 24.3306 26.6291C24.4251 27.9182 24.4509 29.203 24.4079 30.4834C24.4062 30.5208 24.3936 30.5568 24.3716 30.5871C24.3496 30.6174 24.3192 30.6405 24.2842 30.6536C21.3907 31.722 18.4911 32.7739 15.5856 33.8092C15.5117 33.835 15.4369 33.8496 15.3613 33.853C15.2513 33.8582 15.1782 33.8676 15.1421 33.8814ZM51.1585 33.8376L41.9572 30.6252C41.9393 30.6193 41.9237 30.6079 41.9126 30.5926C41.9015 30.5774 41.8955 30.559 41.8953 30.5401C41.8696 29.2683 41.8747 27.9732 41.9108 26.6549C41.9151 26.3799 41.9639 26.1074 42.0552 25.848C42.0878 25.762 42.148 25.7311 42.2356 25.7551C42.5278 25.8359 42.8011 25.9287 43.0555 26.0336C47.7253 27.9551 52.3909 29.8862 57.0521 31.8266C57.1518 31.8679 57.2017 31.9426 57.2017 32.0509L57.2094 36.1012C57.2093 36.1501 57.1948 36.1979 57.1678 36.2387C57.1407 36.2795 57.1023 36.3114 57.0573 36.3306L42.3852 42.3892C42.327 42.4135 42.2621 42.4164 42.202 42.3976C42.1418 42.3788 42.0902 42.3394 42.0562 42.2863C42.0338 42.2513 42.0202 42.2115 42.0165 42.1701C41.8635 40.6318 41.8249 39.121 41.9005 37.6377C41.9032 37.5922 41.9193 37.5486 41.9468 37.5123C41.9744 37.4761 42.0121 37.4488 42.0552 37.434C45.2332 36.3633 48.2693 35.2736 51.1637 34.165C51.461 34.0515 51.4593 33.9424 51.1585 33.8376Z" fill="black" stroke="white" strokeWidth="0.8" />
                    </g>
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-medium text-[24px] leading-[1.5] text-[#1c1c1d] mb-4">
                  Software Development
                </h3>

                {/* Description */}
                <p className="font-normal text-[16px] leading-[1.5] text-black">
                  We craft custom tech solutions designed around your industry. From automation to integration, we help your business run smarter.
                </p>
              </div>

              {/* Learn More Button */}
              <Link
                href="/services"
                onClick={() => setTimeout(() => window.scrollTo(0, 0), 100)}
                className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity mb-[43px]"
              >
                <span>Learn More</span>
                <span>→</span>
              </Link>
            </div>

            {/* Divider */}
            <div className="w-[2px] h-[375px] bg-[#d9d9d9] mx-4"></div>

            {/* Digital Marketing Card */}
            <div className="flex-1 flex flex-col items-start text-left w-full h-full relative pr-8 justify-between">
              {/* Top Content */}
              <div className="flex flex-col items-start mt-6">
                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="41" height="36" viewBox="0 0 41 36" fill="none">
                    <path d="M30.8976 0.592107C31.3906 0.504865 31.8972 0.538467 32.3723 0.689863L32.3726 0.690807C32.842 0.851042 33.2639 1.12239 33.6017 1.48116C33.9393 1.83982 34.1827 2.2749 34.3109 2.74893L39.668 22.942C39.7769 23.408 39.7724 23.8939 39.654 24.3592C39.5355 24.825 39.3064 25.257 38.9861 25.6195C38.5814 26.0744 38.0526 26.4042 37.4646 26.5717C37.0838 26.6709 36.6886 26.7011 36.2982 26.6579L20.1501 24.7697L20.0773 24.7618L21.6887 30.8358C21.8928 31.6053 21.7802 32.4261 21.3758 33.1184C20.9714 33.8104 20.3076 34.3186 19.5291 34.5318L18.015 34.9334C17.4534 35.0785 16.8625 35.0642 16.3108 34.8925C15.759 34.7206 15.2678 34.3979 14.8949 33.9617L9.28643 27.373L9.26596 27.3491L9.23575 27.3571C8.46361 27.5622 7.64304 27.461 6.94942 27.0756C6.25572 26.69 5.7435 26.0504 5.52298 25.2939L5.42857 24.938L2.42316 25.7354L0.560314 18.7136L3.56572 17.9163L3.4901 17.6312C3.28486 16.8576 3.39987 16.0323 3.8092 15.338C4.21853 14.6438 4.88903 14.1372 5.67333 13.929L15.171 11.4094C15.5568 11.3083 15.9193 11.1332 16.2376 10.894L16.2364 10.8933L29.5423 1.19213L29.5432 1.19188C29.9389 0.885884 30.404 0.679458 30.8976 0.592107ZM12.553 26.5508L17.1785 32.0546L17.1981 32.0787L18.7923 31.6558L17.0985 25.2711L12.5017 26.4907L12.553 26.5508ZM18.0141 13.2719C17.7574 13.4582 17.4857 13.6239 17.2014 13.7653L17.1647 13.7832L19.2619 21.6884L19.2986 21.6898C19.6268 21.7013 19.9531 21.7414 20.2739 21.8089L20.2791 21.8095L36.6867 23.7046L36.7596 23.7126L31.3839 3.44967L31.3248 3.49363L18.0141 13.2719ZM8.44513 24.5712L16.356 22.4725L14.2971 14.7116L6.38621 16.8104L8.44513 24.5712ZM36.3755 9.8495C37.1456 9.65838 37.959 9.76823 38.6442 10.16C39.3439 10.5601 39.8529 11.2198 40.0581 11.9935C40.2633 12.767 40.1481 13.5915 39.7388 14.2858C39.3378 14.9658 38.686 15.4642 37.9223 15.68L36.3755 9.8495Z" fill="black" stroke="#ECECEC" strokeWidth="0.1" />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-medium text-[24px] leading-[1.5] text-[#1c1c1d] mb-4">
                  Digital Marketing
                </h3>

                {/* Description */}
                <p className="font-normal text-[16px] leading-[1.5] text-black">
                  We turn insights into action with data-backed marketing strategies. Every campaign is optimized to deliver measurable growth.
                </p>
              </div>

              {/* Learn More Button */}
              <Link
                href="/services#digital-marketing"
                className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity mb-[43px]"
              >
                <span>Learn More</span>
                <span>→</span>
              </Link>
            </div>

            {/* Divider */}
            <div className="w-[2px] h-[375px] bg-[#d9d9d9] mx-4"></div>

            {/* UI/UX Design Card */}
            <div className="flex-1 flex flex-col items-start text-left w-full h-full relative justify-between">
              {/* Top Content */}
              <div className="flex flex-col items-start mt-6">
                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                    <path d="M32.6 15.8176C32.6 9.3032 32.6 6.0477 30.6076 4.023C28.6152 1.9983 25.4107 2 19 2H15.6C9.1893 2 5.9831 2 3.9924 4.023C2.0017 6.046 2 9.3032 2 15.8176C2 22.332 2 25.5875 3.9924 27.6122C4.7914 28.4231 5.7842 28.9093 7.1 29.2" stroke="black" strokeWidth="3" strokeLinecap="round" />
                    <path d="M36 28.35C36 25.1625 36 23.5696 35.1891 22.451C34.927 22.0902 34.6098 21.773 34.249 21.5109C33.1304 20.7 31.5375 20.7 28.35 20.7H19.85C16.6625 20.7 15.0696 20.7 13.951 21.5109C13.5903 21.773 13.273 22.0902 13.0109 22.451C12.2 23.5713 12.2 25.1642 12.2 28.35C12.2 31.5358 12.2 33.1304 13.0109 34.249C13.2735 34.6098 13.5914 34.9271 13.9527 35.1891C15.0696 36 16.6625 36 19.85 36H28.35C31.5375 36 33.1304 36 34.249 35.1891C34.6098 34.9269 34.927 34.6097 35.1891 34.249C36 33.1304 36 31.5375 36 28.35Z" stroke="black" strokeWidth="3" />
                    <path d="M26.65 25.8L28.214 27.1481C28.8719 27.7142 29.2 27.9981 29.2 28.35C29.2 28.7019 28.8719 28.9859 28.214 29.552L26.65 30.9M21.55 25.8L19.986 27.1481C19.3281 27.7142 19 27.9981 19 28.35C19 28.7019 19.3281 28.9859 19.986 29.552L21.55 30.9M2.84998 8.80005H31.75" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-medium text-[24px] leading-[1.5] text-[#1c1c1d] mb-4">
                  UI/UX Design
                </h3>

                {/* Description */}
                <p className="font-normal text-[16px] leading-[1.5] text-black">
                  We craft seamless digital experiences that put users first. Every interface is designed to engage, delight, and convert
                </p>
              </div>

              {/* Learn More Button */}
              <Link
                href="/services#ui-ux"
                className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity mb-[43px]"
              >
                <span>Learn More</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Heading */}
      <div className="block lg:hidden text-center w-full px-4 mb-6">
        <h2
          className="font-bold text-[32px] leading-[1.2]"
        >
          <span style={{ color: '#0A2540' }}>Our Services,</span>
          <br />
          <span style={{ color: '#0848C8' }}>Your Growth</span>
        </h2>
      </div>

      {/* Mobile Service Cards */}
      <div className="block lg:hidden w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-6">
          {/* Software Development Mobile Card */}
          <div className="bg-white rounded-[20px] shadow-[0px_4px_20.6px_0px_rgba(0,0,0,0.09)] p-6 transition-all duration-300 ease-out hover:shadow-[0px_8px_30px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1 group">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 flex items-center justify-center group-hover:animate-bounce-subtle transition-all duration-300 flex-shrink-0">
                <svg width="66" height="66" viewBox="0 0 66 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="mask0_227_1320_mobile" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="66" height="66">
                    <path d="M0 0H66V66H0V0Z" fill="white" />
                  </mask>
                  <g mask="url(#mask0_227_1320_mobile)">
                    <path d="M26.3592 46.4355L35.4677 19.4889C35.5005 19.3919 35.5653 19.3089 35.6515 19.2536C35.7377 19.1984 35.8402 19.174 35.942 19.1847L39.719 19.5714C39.7863 19.5781 39.8513 19.5997 39.909 19.6349C39.9668 19.67 40.016 19.7177 40.0529 19.7744C40.0898 19.831 40.1134 19.8953 40.1221 19.9624C40.1308 20.0294 40.1243 20.0976 40.1031 20.1618L31.2086 46.7371C31.1788 46.8271 31.1214 46.9054 31.0446 46.961C30.9678 47.0165 30.8754 47.0464 30.7806 47.0465L26.7846 47.031C26.7131 47.0308 26.6427 47.0134 26.5793 46.9805C26.4836 46.931 26.4087 46.8487 26.3683 46.7488C26.3279 46.6488 26.3247 46.5377 26.3592 46.4355Z" fill="black" />
                    <path d="M15.1421 33.8814C14.8396 34 14.8414 34.1143 15.1473 34.2243C18.2703 35.3535 21.2815 36.4131 24.181 37.4031C24.2482 37.4267 24.3067 37.4701 24.3486 37.5277C24.3905 37.5852 24.4139 37.6542 24.4157 37.7254C24.441 39.0944 24.4057 40.4639 24.3099 41.8298C24.3002 41.9665 24.2707 42.1011 24.2223 42.2294C24.1604 42.3892 24.0504 42.4365 23.8923 42.3712L9.15315 36.2533C9.12026 36.2391 9.0925 36.2152 9.07361 36.1848C9.05471 36.1544 9.04558 36.1189 9.04745 36.0831L9.23823 32.0793C9.24055 32.0305 9.25652 31.9834 9.28433 31.9433C9.31213 31.9032 9.35065 31.8717 9.3955 31.8524L23.8072 25.6752C23.8433 25.6594 23.8825 25.6516 23.9219 25.6524C23.9613 25.6532 24.0001 25.6624 24.0356 25.6796C24.0717 25.6967 24.1038 25.7212 24.1297 25.7516C24.1557 25.7819 24.1749 25.8174 24.1862 25.8557C24.2635 26.1187 24.3117 26.3765 24.3306 26.6291C24.4251 27.9182 24.4509 29.203 24.4079 30.4834C24.4062 30.5208 24.3936 30.5568 24.3716 30.5871C24.3496 30.6174 24.3192 30.6405 24.2842 30.6536C21.3907 31.722 18.4911 32.7739 15.5856 33.8092C15.5117 33.835 15.4369 33.8496 15.3613 33.853C15.2513 33.8582 15.1782 33.8676 15.1421 33.8814ZM51.1585 33.8376L41.9572 30.6252C41.9393 30.6193 41.9237 30.6079 41.9126 30.5926C41.9015 30.5774 41.8955 30.559 41.8953 30.5401C41.8696 29.2683 41.8747 27.9732 41.9108 26.6549C41.9151 26.3799 41.9639 26.1074 42.0552 25.848C42.0878 25.762 42.148 25.7311 42.2356 25.7551C42.5278 25.8359 42.8011 25.9287 43.0555 26.0336C47.7253 27.9551 52.3909 29.8862 57.0521 31.8266C57.1518 31.8679 57.2017 31.9426 57.2017 32.0509L57.2094 36.1012C57.2093 36.1501 57.1948 36.1979 57.1678 36.2387C57.1407 36.2795 57.1023 36.3114 57.0573 36.3306L42.3852 42.3892C42.327 42.4135 42.2621 42.4164 42.202 42.3976C42.1418 42.3788 42.0902 42.3394 42.0562 42.2863C42.0338 42.2513 42.0202 42.2115 42.0165 42.1701C41.8635 40.6318 41.8249 39.121 41.9005 37.6377C41.9032 37.5922 41.9193 37.5486 41.9468 37.5123C41.9744 37.4761 42.0121 37.4488 42.0552 37.434C45.2332 36.3633 48.2693 35.2736 51.1637 34.165C51.461 34.0515 51.4593 33.9424 51.1585 33.8376Z" fill="black" />
                  </g>
                </svg>
              </div>

              <div className="flex-1">
                <h3 className="font-medium text-[20px] leading-[1.3] text-[#1c1c1d] mb-3">
                  Software Development
                </h3>
                <p className="font-normal text-[16px] leading-[1.5] text-black mb-4">
                  We craft custom tech solutions designed around your industry. From automation to integration, we help your business run smarter.
                </p>
                <Link
                  href="/services"
                  onClick={() => setTimeout(() => window.scrollTo(0, 0), 100)}
                  className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                >
                  Learn More <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Digital Marketing Mobile Card */}
          <div className="bg-white rounded-[20px] shadow-[0px_4px_20.6px_0px_rgba(0,0,0,0.09)] p-6 transition-all duration-300 ease-out hover:shadow-[0px_8px_30px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1 group">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 flex items-center justify-center group-hover:animate-bounce-subtle transition-all duration-300 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="41" height="36" viewBox="0 0 41 36" fill="none">
                  <path d="M30.8976 0.592107C31.3906 0.504865 31.8972 0.538467 32.3723 0.689863L32.3726 0.690807C32.842 0.851042 33.2639 1.12239 33.6017 1.48116C33.9393 1.83982 34.1827 2.2749 34.3109 2.74893L39.668 22.942C39.7769 23.408 39.7724 23.8939 39.654 24.3592C39.5355 24.825 39.3064 25.257 38.9861 25.6195C38.5814 26.0744 38.0526 26.4042 37.4646 26.5717C37.0838 26.6709 36.6886 26.7011 36.2982 26.6579L20.1501 24.7697L20.0773 24.7618L21.6887 30.8358C21.8928 31.6053 21.7802 32.4261 21.3758 33.1184C20.9714 33.8104 20.3076 34.3186 19.5291 34.5318L18.015 34.9334C17.4534 35.0785 16.8625 35.0642 16.3108 34.8925C15.759 34.7206 15.2678 34.3979 14.8949 33.9617L9.28643 27.373L9.26596 27.3491L9.23575 27.3571C8.46361 27.5622 7.64304 27.461 6.94942 27.0756C6.25572 26.69 5.7435 26.0504 5.52298 25.2939L5.42857 24.938L2.42316 25.7354L0.560314 18.7136L3.56572 17.9163L3.4901 17.6312C3.28486 16.8576 3.39987 16.0323 3.8092 15.338C4.21853 14.6438 4.88903 14.1372 5.67333 13.929L15.171 11.4094C15.5568 11.3083 15.9193 11.1332 16.2376 10.894L16.2364 10.8933L29.5423 1.19213L29.5432 1.19188C29.9389 0.885884 30.404 0.679458 30.8976 0.592107ZM12.553 26.5508L17.1785 32.0546L17.1981 32.0787L18.7923 31.6558L17.0985 25.2711L12.5017 26.4907L12.553 26.5508ZM18.0141 13.2719C17.7574 13.4582 17.4857 13.6239 17.2014 13.7653L17.1647 13.7832L19.2619 21.6884L19.2986 21.6898C19.6268 21.7013 19.9531 21.7414 20.2739 21.8089L20.2791 21.8095L36.6867 23.7046L36.7596 23.7126L31.3839 3.44967L31.3248 3.49363L18.0141 13.2719ZM8.44513 24.5712L16.356 22.4725L14.2971 14.7116L6.38621 16.8104L8.44513 24.5712ZM36.3755 9.8495C37.1456 9.65838 37.959 9.76823 38.6442 10.16C39.3439 10.5601 39.8529 11.2198 40.0581 11.9935C40.2633 12.767 40.1481 13.5915 39.7388 14.2858C39.3378 14.9658 38.686 15.4642 37.9223 15.68L36.3755 9.8495Z" fill="black" stroke="#ECECEC" strokeWidth="0.1" />
                </svg>
              </div>

              <div className="flex-1">
                <h3 className="font-medium text-[20px] leading-[1.3] text-[#1c1c1d] mb-3">
                  Digital Marketing
                </h3>
                <p className="font-normal text-[16px] leading-[1.5] text-black mb-4">
                  We turn insights into action with data-backed marketing strategies. Every campaign is optimized to deliver measurable growth.
                </p>
                <Link
                  href="/services#digital-marketing"
                  className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                >
                  Learn More <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* UI/UX Design Mobile Card */}
          <div className="bg-white rounded-[20px] shadow-[0px_4px_20.6px_0px_rgba(0,0,0,0.09)] p-6 transition-all duration-300 ease-out hover:shadow-[0px_8px_30px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1 group">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 flex items-center justify-center group-hover:animate-bounce-subtle transition-all duration-300 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <path d="M32.6 15.8176C32.6 9.3032 32.6 6.0477 30.6076 4.023C28.6152 1.9983 25.4107 2 19 2H15.6C9.1893 2 5.9831 2 3.9924 4.023C2.0017 6.046 2 9.3032 2 15.8176C2 22.332 2 25.5875 3.9924 27.6122C4.7914 28.4231 5.7842 28.9093 7.1 29.2" stroke="black" strokeWidth="3" strokeLinecap="round" />
                  <path d="M36 28.35C36 25.1625 36 23.5696 35.1891 22.451C34.927 22.0902 34.6098 21.773 34.249 21.5109C33.1304 20.7 31.5375 20.7 28.35 20.7H19.85C16.6625 20.7 15.0696 20.7 13.951 21.5109C13.5903 21.773 13.273 22.0902 13.0109 22.451C12.2 23.5713 12.2 25.1642 12.2 28.35C12.2 31.5358 12.2 33.1304 13.0109 34.249C13.2735 34.6098 13.5914 34.9271 13.9527 35.1891C15.0696 36 16.6625 36 19.85 36H28.35C31.5375 36 33.1304 36 34.249 35.1891C34.6098 34.9269 34.927 34.6097 35.1891 34.249C36 33.1304 36 31.5375 36 28.35Z" stroke="black" strokeWidth="3" />
                  <path d="M26.65 25.8L28.214 27.1481C28.8719 27.7142 29.2 27.9981 29.2 28.35C29.2 28.7019 28.8719 28.9859 28.214 29.552L26.65 30.9M21.55 25.8L19.986 27.1481C19.3281 27.7142 19 27.9981 19 28.35C19 28.7019 19.3281 28.9859 19.986 29.552L21.55 30.9M2.84998 8.80005H31.75" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="flex-1">
                <h3 className="font-medium text-[20px] leading-[1.3] text-[#1c1c1d] mb-3">
                  UI/UX Design
                </h3>
                <p className="font-normal text-[16px] leading-[1.5] text-black mb-4">
                  We craft seamless digital experiences that put users first. Every interface is designed to engage, delight, and convert
                </p>
                <Link
                  href="/services#ui-ux"
                  className="text-[#0848C8] font-medium text-[16px] inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                >
                  Learn More <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};