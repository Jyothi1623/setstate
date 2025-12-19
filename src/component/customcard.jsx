import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Customcard(props) {
  return (
    <Card 
     bg={"Info".toLowerCase()}
          key={"Info"}
          text={"LInfo".toLowerCase() === 'light' ? 'dark' : 'white'}
          style={{ width: '22rem', height:'45rem' }}
          className="mb-2"
          >
      <Card.Img variant="top" src={props.product.image} style={{ width: '20rem' }}/>
      <Card.Body>
        <Card.Title>{props.product.title}</Card.Title>
        <Card.Text>
          {props.product.description .slice(0,50)}
        </Card.Text>
        <Button variant="success">{props.product.category}</Button>
      </Card.Body>
    </Card>
  );
}

export default Customcard;