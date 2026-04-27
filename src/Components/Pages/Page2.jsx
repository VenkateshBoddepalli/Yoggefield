import React, { useState } from "react";
import "./Page2.css";
import collegeVideo from "../../Assets/college-video.mp4"
import ActionScreen1 from "../../Assets/actionscreen1.png";
import ActionScreen3 from "../../Assets/actionscreen3.jpg";
import ActionScreen4 from "../../Assets/actionscreen4.jpg"
import ActionScreen5 from "../../Assets/actionscreen5.jpg"

const media = [
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "mrabujoe", views: "126,819", likes: "1,283", avatar: ActionScreen1 },
  { type: "video", src: collegeVideo, title: "WASP", author: "johndoe", views: "98,230", likes: "954", avatar: ActionScreen3 },
  { type: "video", src: collegeVideo, title: "SERVER WASP", author: "shashikant", views: "204,500", likes: "5,432", avatar: ActionScreen5 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "pavan_dev", views: "15,200", likes: "230", avatar: ActionScreen4 },
  { type: "video", src: collegeVideo, title: "GRANDMA vs WASP", author: "design_guru", views: "45,000", likes: "890", avatar: ActionScreen3 },
  { type: "video", src: collegeVideo, title: "SLIDESHOW", author: "lohith.k", views: "88,100", likes: "1,100", avatar: ActionScreen1 },
];

const Page2 = () => {
  const [activeTab, setActiveTab] = useState("submissions");

  return (
    <div className="page2">
 
      {/* Tabs  */}
      <div className="tabs">
        <span className={activeTab === "submissions" ? "active" : ""}>
          Submissions
        </span>

        <span
          className={activeTab === "theme" ? "active" : ""}
          onClick={() => setActiveTab("theme")}
        >
          Theme
        </span>

        <span
          className={activeTab === "terms" ? "active" : ""}
          onClick={() => setActiveTab("terms")}
        >
          Terms
        </span>
      </div>

      {/* Theme / Terms Content  */}
      <div className="tab-content">
        {activeTab === "theme" && <p>Theme content goes here...</p>}
        {activeTab === "terms" && <p>Terms & conditions go here...</p>}
      </div>

      <div className="parent">
        {media.map((item, index) => (
          <div key={index} className="card">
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

export default Page2;
