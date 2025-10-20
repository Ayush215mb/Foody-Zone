import React from "react";
import styled from "styled-components";

const Food = ({ data }) => {
  return (
    <FoodContainer>
      <Foodcards>
        {data?.map(({ name, image, text, price }) => {
          return (
            <FoodCard key={name}>
              <div className="Food_Img">
                <img
                  src={"http://localhost:9000" + image}
                  alt={name + "image"}
                />
              </div>
              <div className="food_info">
                <div className="info">
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>

                <Button>$ {price}</Button>
              </div>
            </FoodCard>
          );
        })}
      </Foodcards>
    </FoodContainer>
  );
};

export default Food;

const FoodContainer = styled.div`
  background-image: url(/bg.png);
  background-size: cover;
  height: calc(100vh - 75px);
`;

const Foodcards = styled.div`
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  row-gap: 32px;
  column-gap: 20px;
  justify-content: center;
  align-items: center;
  padding-top: 80px;
  margin-inline: 30px;
`;

const FoodCard = styled.div`
  width: 340px;
  height: 167px;
  border: 0.66px solid;

  border-image-source: radial-gradient(
      80.69% 208.78% at 108.28% 112.58%,
      #eabfff 0%,
      rgba(135, 38, 183, 0) 100%
    ),
    radial-gradient(
      80.38% 222.5% at -13.75% -12.36%,
      #98f9ff 0%,
      rgba(255, 255, 255, 0) 100%
    );

  background: url(.png),
    radial-gradient(
      90.16% 143.01% at 15.32% 21.04%,
      rgba(165, 239, 255, 0.2) 0%,
      rgba(110, 191, 244, 0.0447917) 77.08%,
      rgba(70, 144, 213, 0) 100%
    );
  background-blend-mode: overlay, normal;
  backdrop-filter: blur(13.1842px);

  border-radius: 20px;

  display: flex;
  padding: 8px;

  .food_info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    /* align-items: end; */
    h3 {
      margin-top: 10px;
      font-size: 1.5rem;

      font-weight: 600;
    }
    p {
      margin-top: 10px;
      font-size: 1rem;
    }

    button {
      font-size: 16px;
    }
  }
`;

const Button = styled.button`
  /* background: ${({ isSelected }) => (isSelected ? "#f22f2f" : "#ff4343")};
  outline: 1px solid ${({ isSelected }) =>
    isSelected ? "white" : "#ff4343"}; */
  background-color: #f22f2f;
  border-radius: 5px;
  padding: 8px 13px;
  border: none;
  color: white;
  cursor: pointer;
  /* margin-top: 40px;
  margin-left: 100px; */

  &:hover {
    background-color: #f22f2f;
  }
`;
