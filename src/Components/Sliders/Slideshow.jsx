import React from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import './Slideshow.css';

import ActionScreen1 from "../../Assets/actionscreen1.png";
import ActionScreen3 from "../../Assets/actionscreen3.jpg";
import ActionScreen4 from "../../Assets/actionscreen4.jpg"
import ActionScreen5 from "../../Assets/actionscreen5.jpg"
import collegeVideo from "../../Assets/college-video.mp4"

const slideImages = [
  {
    url: ActionScreen5,
    caption: 'Slider 1',
    link: '/page1'
  },
  {
    url: ActionScreen1,
    caption: 'Slider 2',
    link: '/page1'
  },
  {
    url: ActionScreen4,
    caption: 'Slider 3'
  },
  {
    url: ActionScreen5,
    caption: 'Slider 4'
  },
];

const media = [
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "mrabujoe", views: "126,819", likes: "1,283", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "johndoe", views: "98,230", likes: "954", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "shashikant", views: "204,500", likes: "5,432", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "pavan_dev", views: "15,200", likes: "230", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "design_guru", views: "45,000", likes: "890", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "lohith.k", views: "88,100", likes: "1,100", avatar: ActionScreen1 },
];

const Slideshow = () => {

  const navigate = useNavigate();
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);


  return (
    <div className="slider">
      <div className="slide-track" data-aos="fade-up">
        /* duplicate for infinite loop */
        {[...slideImages, ...slideImages].map((item, index) => (
          <div className="slide" key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
            <div
              className="slide-card"
              style={{ backgroundImage: `url(${item.url})` }}
              onClick={() => navigate(item.link)}
            >
              {/* <span className="slide-caption">{item.caption}</span> */}
            </div>
          </div>
        ))}
      </div>


      <div className="submissions-section" data-aos="fade-right">
        <h4 className="heading-text">All Submissions</h4>

        <div className="controls-container">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" placeholder="Search video" />
          </div>

          <div className="filter-dropdown">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="21" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="21" y1="18" x2="3" y2="18"></line></svg>
            <select>
              <option value="mostLiked">Most Liked</option>
              <option value="mostViewed">Most Viewed</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="parent">
        {media.map((item, index) => (
          <div key={index} className="card" data-aos="fade-up" data-aos-delay={index * 100}>
            <div className="video-container">
              <video src={item.src} controls width="100%" />
            </div>
            <div className="card-info">
              <h5 className="card-title">{item.title}</h5>
              <div className="card-meta">
                <div className="card-author">
                  <span className="author-link">by</span>
                  <img src={item.avatar} alt={item.author} className="author-avatar" />
                  <span className="author-name">{item.author}</span>
                </div>
                <div className="card-stats">
                  <div className="stat-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    <span>{item.views}</span>
                  </div>
                  <div className="stat-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
                    <span>{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Slideshow;
