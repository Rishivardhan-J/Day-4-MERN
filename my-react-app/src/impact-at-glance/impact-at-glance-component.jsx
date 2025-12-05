import React from "react";
import { ImpactAtStyle } from "./impact-at-glance-style";
import collegeImg from "../assets/college.png";
import studentsImg from "../assets/students.png";
import booksImg from "../assets/books.png";
import trainersImg from "../assets/trainers.png";

const ImpactAtGlance = () => {
  return (
    <ImpactAtStyle>
      <div className="impact-at-glance">
        <div className="impact-at-glance_container_title">
          <h2>Impact at a <span>Glance</span></h2>
        </div>

        <div className="impact-at-glance__cards">
          <div className="card element1">
            <div className="card-content">
              <p>Colleges</p>
              <h3>100+</h3>
            </div>
            <img src={collegeImg} alt="College" />
          </div>

          <div className="card element2">
            <div className="card-content">
              <p>Students</p>
              <h3>1,00,000</h3>
            </div>
            <img src={studentsImg} alt="Students" />
          </div>

          <div className="card element3">
            <div className="card-content">
              <p>Study Materials</p>
              <h3>1000+</h3>
            </div>
            <img src={booksImg} alt="Books" />
          </div>

          <div className="card element4">
            <div className="card-content">
              <p>Professional Trainers</p>
              <h3>150</h3>
            </div>
            <img src={trainersImg} alt="Trainers" />
          </div>
        </div>
      </div>
    </ImpactAtStyle>
  );
};

export default ImpactAtGlance;