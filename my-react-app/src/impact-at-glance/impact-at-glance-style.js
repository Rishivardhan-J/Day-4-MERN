import styled from "styled-components";

export const ImpactAtStyle = styled.section`
  padding: 60px 20px;
  text-align: center;
  //background-color: #f8f9fa;
  font-family: Inter, sans-serif;

  .impact-at-glance {
    max-width: 1200px;
    margin: 0 auto;
  }

  .impact-at-glance_container_title h2 {
    font-size: 48px;
    font-weight: 600;
    color: #333;
    margin-bottom: 50px;
    font-family: Inter, sans-serif;
  }

  .impact-at-glance_container_title span {
    color: #ff4757;
  }

  .impact-at-glance__cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

  .card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }

  .element1 {
    background-color: #fce4ec;
  }

  .element2 {
    background-color: #e3f2fd;
  }

  .element3 {
    background-color: #e8f5e8;
  }

  .element4 {
    background-color: #fff3e0;
  }

  .card-content {
    text-align: left;
  }

  .card-content p {
    font-size: 18px;
    color: #666;
    margin: 0 0 10px 0;
    font-family: Inter, sans-serif;
  }

  .card-content h3 {
    font-size: 36px;
    font-weight: 700;
    color: #333;
    margin: 0;
    font-family: Inter, sans-serif;
  }

  .card img {
    width: 80px;
    height: 80px;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    .impact-at-glance__cards {
      grid-template-columns: 1fr;
    }
  }
`;