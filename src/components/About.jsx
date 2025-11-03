import React from 'react';
import "../styles/About.css";

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <div className="about-content">
          <h1>Biz Haqimizda</h1>
          <div className="about-grid">
            <div className="about-text">
              <h2>MebelStore - Ishonchli Mebel Hamkoringiz</h2>
              <p>
                2010-yildan beri mijozlarimizga yuqori sifatli va zamonaviy mebellarni 
                taklif qilmoqdamiz. Bizning maqsadimiz - har bir uyga chiroy va qulaylik olib kirish.
              </p>
              
              <h3>Nima uchun bizni tanlashadi?</h3>
              <ul>
                <li>✅ 10 yillik tajriba</li>
                <li>✅ 5000+ mamnun mijoz</li>
                <li>✅ Bepul yetkazib berish</li>
                <li>✅ 2 yil kafolat</li>
                <li>✅ Qulay to'lov shartlari</li>
              </ul>
            </div>
            
            <div className="about-stats">
              <div className="stat">
                <h3>10+</h3>
                <p>Yillik tajriba</p>
              </div>
              <div className="stat">
                <h3>5000+</h3>
                <p>Mamnun mijoz</p>
              </div>
              <div className="stat">
                <h3>100+</h3>
                <p>Mahsulot turlari</p>
              </div>
              <div className="stat">
                <h3>24/7</h3>
                <p>Qo'llab-quvvatlash</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;