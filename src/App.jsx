
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";


const firstName = "Alex";

function App() {
  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      <Card
        style={{ width: "22rem" }}
        className="shadow-lg p-3 mb-4 bg-white rounded"
      >
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h2 className="fw-bold">
        {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
      </h2>

      {firstName && (
        <img
          src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
          alt="Welcome"
          className="rounded-circle mt-3 shadow"
          width="120"
          height="120"
        />
      )}
    </Container>
  );
}

export default App;