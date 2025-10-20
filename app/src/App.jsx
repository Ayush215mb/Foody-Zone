import styled from "styled-components";

import Navigation from "./components/Navigation";
import "./App.css";
import Food from "./components/Food";
import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:9000/";

const App = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFoodData = async () => {
      setLoading(true);
      try {
        const response = await fetch(BASE_URL);

        const json = await response.json();

        // console.log(json);

        setData(json);

        setLoading(false);
      } catch (error) {
        setError("unable to fetch data");
      }
    };

    fetchFoodData();
  }, []);

  // const temp = [
  //   {
  //     name: "Boilded Egg",
  //     price: 10,
  //     text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
  //     image: "/images/egg.png",
  //     type: "breakfast",
  //   },
  // ];

  if (error) return <div>{error}</div>;
  if (loading) return <div>loading.....</div>;

  return (
    <Container>
      <Navigation />
      <Food data={data} />
    </Container>
  );
};

export default App;

const Container = styled.div``;
