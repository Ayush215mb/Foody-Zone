import React from "react";
import styled from "styled-components";
const Navigation = () => {
  return (
    <div>
      <Navcont>
        <div className="logo">
          <img src="/public/logo.svg" alt="logo" />
        </div>
        <ul>
          <li>All</li>
          <li>Breakfast</li>
          <li>Lunch</li>
          <li>Dinner</li>
        </ul>

        <input placeholder="Enter food ..." type="text" className="search" />
      </Navcont>
    </div>
  );
};

export default Navigation;

const Navcont = styled.div`
  background-color: black;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-block: 20px;
  padding-inline: 10px;
  min-height: 75px;

  img {
    cursor: pointer;
  }
  ul {
    color: white;
    display: flex;
    font-size: 24px;
    gap: 35px;
    list-style: none;
    cursor: pointer;
  }
  .search {
    padding: 10px;
    min-width: 20px;
    border-radius: 10px;
    border: none;
  }
`;
